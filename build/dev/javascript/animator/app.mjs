//# sourceMappingURL=app.mjs.map
import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, library, current) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.library = library;
    this.current = current;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, library, current) =>
  new Model(source, code_open, output, shape_slider, speed, library, current);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$library = (value) => value.library;
export const Model$Model$5 = (value) => value.library;
export const Model$Model$current = (value) => value.current;
export const Model$Model$6 = (value) => value.current;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SetDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetDrawing = ($0) => new SetDrawing($0);
export const Msg$isSetDrawing = (value) => value instanceof SetDrawing;
export const Msg$SetDrawing$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function open(model, name) {
  let _block;
  let _pipe = $dict.get(model.library, name);
  _block = $result.unwrap(_pipe, default_code);
  let source = _block;
  return [
    new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.library,
      name,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

export function init(_) {
  let $ = $examples.all;
  let first;
  if ($ instanceof $Empty) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      67,
      "init",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 1993,
        end: 2036,
        pattern_start: 2004,
        pattern_end: 2021
      }
    )
  } else {
    first = $.head[0];
  }
  return open(
    new Model("", true, "", 10, 10, $dict.from_list($examples.all), first),
    first,
  );
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let model$1 = new Model(
        text,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        $dict.insert(model.library, model.current, text),
        model.current,
      );
      let $ = run_source(model$1.shape_slider, text);
      if ($ instanceof Ok) {
        let paths = $[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            "",
            model$1.shape_slider,
            model$1.speed,
            model$1.library,
            model$1.current,
          ),
          $effect.from(
            (_) => {
              $render.reset_clock();
              return $render.set_drawing(
                $list.map(
                  paths,
                  (p) => { return $render.render_path(p, "#89ddff"); },
                ),
              );
            },
          ),
        ];
      } else {
        let msg$1 = $[0];
        return [
          new Model(
            model$1.source,
            model$1.code_open,
            msg$1,
            model$1.shape_slider,
            model$1.speed,
            model$1.library,
            model$1.current,
          ),
          $effect.none(),
        ];
      }
    } else if (msg instanceof SetShape) {
      let n = msg[0];
      loop$model = new Model(
        model.source,
        model.code_open,
        model.output,
        n,
        model.speed,
        model.library,
        model.current,
      );
      loop$msg = new SetCode(model.source);
    } else if (msg instanceof SetSpeed) {
      let n = msg[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          n,
          model.library,
          model.current,
        ),
        $effect.from(
          (_) => { return $render.set_speed($int.to_float(n) / 10.0); },
        ),
      ];
    } else if (msg instanceof SetDrawing) {
      let name = msg[0];
      return open(model, name);
    } else {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.library,
          model.current,
        ),
        $effect.none(),
      ];
    }
  }
}

function slider(id, low, high, value, msg) {
  return $html.input(
    listPrepend(
      $attr.type_("range"),
      listPrepend(
        $attr.min(low),
        listPrepend(
          $attr.max(high),
          listPrepend(
            $attr.value($int.to_string(value)),
            listPrepend(
              $attr.attribute("data-test-id", id),
              listPrepend(
                $event.on_input(
                  (v) => { return msg($result.unwrap($int.parse(v), value)); },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function drawing_menu(model) {
  let _block;
  let _pipe = $dict.keys(model.library);
  _block = $list.sort(_pipe, $string.compare);
  let names = _block;
  return $html.select(
    listPrepend(
      $attr.attribute("data-test-id", "drawing-select"),
      listPrepend(
        $event.on_input((var0) => { return new SetDrawing(var0); }),
        $List$Empty$const,
      ),
    ),
    $list.map(
      names,
      (name) => {
        return $html.option(
          listPrepend(
            $attr.value(name),
            listPrepend(
              $attr.selected(name === model.current),
              $List$Empty$const,
            ),
          ),
          name,
        );
      },
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("reveal-code"), $List$Empty$const),
    listPrepend(
      drawing_menu(model),
      listPrepend(
        slider(
          "shape-slider",
          "0",
          "100",
          model.shape_slider,
          (var0) => { return new SetShape(var0); },
        ),
        listPrepend(
          slider(
            "speed-slider",
            "-30",
            "30",
            model.speed,
            (var0) => { return new SetSpeed(var0); },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.output;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend(
        $attr.class$("output"),
        listPrepend(
          $attr.attribute(
            "style",
            "position:absolute;left:0;right:0;bottom:0;background:rgba(10,10,20,0.9);color:#ff8a8a",
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_error(model),
          listPrepend(view_controls(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      244,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 7641,
        end: 7690,
        pattern_start: 7652,
        pattern_end: 7657
      }
    )
  }
  return undefined;
}
