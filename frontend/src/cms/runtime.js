import { Fragment, jsx as originalJsx, jsxs as originalJsxs } from "react/jsx-runtime";
import { iconTypes } from "./state";
import { ManagedElement } from "./ManagedElement";

function instrument(factory) {
  return (type, props, key) => {
    if (props.cmsGraphic) {
      iconTypes.add(type);
      const { cmsGraphic, ...rest } = props;
      return factory(type, rest, key);
    }
    return props.cmsKey
    ? factory(ManagedElement, { ...props, elementType: type }, key)
    : factory(type, props, key);
  };
}

export { Fragment };
export const jsx = instrument(originalJsx);
export const jsxs = instrument(originalJsxs);
