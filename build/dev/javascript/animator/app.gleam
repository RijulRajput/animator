//// Animator -- an application for program-generated drawings.
import examples
import gleam/dict.{type Dict}
import gleam/string
import gleam/int
import gleam/list
import render
import builtins
import drawing
import editor
import errors
import gleam/result
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import shape.{type Path}


/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    shape_slider: Int,
    speed: Int,
    library: Dict(String, String),
    current: String,
  )
}

pub type Msg {
  SetCode(String)
  SetShape(Int)
  SetSpeed(Int)
  SetDrawing(String)

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let assert [#(first, _), ..] = examples.all
  open(
    Model(
      source: "",
      code_open: True,
      output: "",
      shape_slider: 10,
      speed: 10,
      library: dict.from_list(examples.all),
      current: first,
    ),
    first,
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let model =
        Model(
          ..model,
          source: text,
          library: dict.insert(model.library, model.current, text),
        )
      case run_source(model.shape_slider, text) {
        Ok(paths) -> #(
          Model(..model, output: ""),
          effect.from(fn(_) {
            render.reset_clock()
            render.set_drawing(
              list.map(paths, fn(p) { render.render_path(p, "#89ddff")}),
            )
          }),
        )
        Error(msg) -> #(
          Model(..model, output: msg),
          effect.none()
        )
      }
    }
      SetShape(n) -> 
        update(Model(..model, shape_slider: n), SetCode(model.source))
      
      SetSpeed(n) -> #(
        Model(..model, speed: n),
        effect.from(fn(_) { render.set_speed(int.to_float(n) /. 10.0)})
      )
      SetDrawing(name) -> open(model, name)
  }
}

fn open(model: Model, name: String) -> #(Model, Effect(Msg)) {
  let source = dict.get(model.library, name) |> result.unwrap(default_code)
  #(
    Model(..model, current: name),
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source))}),
    ]),
  )
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_error(model),
    view_controls(model),
  ])
}
fn view_error(model: Model) -> Element(Msg) {
  case model.output {
    "" -> element.none()
    msg ->
      html.pre(
        [
          attr.class("output"),
          attr.attribute(
            "style",
            "position:absolute;left:0;right:0;bottom:0;background:rgba(10,10,20,0.9);color:#ff8a8a",
          ),
        ],
        [html.text(msg)],
      )
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("reveal-code")], [
    drawing_menu(model),
    slider("shape-slider", "0", "100", model.shape_slider, SetShape), 
    slider("speed-slider", "-30", "30", model.speed, SetSpeed),
  ])
}
fn drawing_menu(model: Model) -> Element(Msg) {
    let names = dict.keys(model.library) |> list.sort(string.compare)
    html.select(
      [
        attr.attribute("data-test-id", "drawing-select"),
        event.on_input(SetDrawing),
      ],
      list.map(names, fn(name) {
        html.option([attr.value(name), attr.selected(name == model.current)], name)
      })
    )
}
fn slider(id, low, high, value, msg) -> Element(Msg) {
  html.input([
    attr.type_("range"),
    attr.min(low),
    attr.max(high),
    attr.value(int.to_string(value)),
    attr.attribute("data-test-id", id),
    event.on_input(fn(v) { msg(result.unwrap(int.parse(v), value))})

  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
