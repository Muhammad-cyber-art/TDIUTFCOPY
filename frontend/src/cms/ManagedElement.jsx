import React, { Children, createElement, forwardRef, useContext } from "react";
import DOMPurify from "dompurify";
import { CmsContext, editorNodes, iconTypes, recordKey, slotOf } from "./state";

const containers = new Set(["div", "section", "nav", "main", "aside", "header", "footer", "article", "ul", "ol"]);
function addedBlock(block, index, list) {
  let child;
  if (block.type === "link") child = <a href={block.url}>{block.text}</a>;
  else if (block.type === "image") child = <img src={block.url} alt={block.text} style={{maxWidth:"100%"}} />;
  else child = createElement(block.type === "heading" ? "h2" : "p", null, block.text);
  return createElement(list ? "li" : React.Fragment, { key: "cms-extra-" + index }, child);
}

export const ManagedElement = forwardRef(function ManagedElement({ elementType, cmsKey, cmsItem, ...props }, forwarded) {
  const cms = useContext(CmsContext);
  if (!cms) return createElement(elementType, { ...props, ref: forwarded });
  const scope = cmsKey.startsWith("portal/shared/") ? "global" : cms.path;
  const slot = slotOf({cmsKey, cmsItem});
  const key = recordKey(scope, cms.language, slot);
  const record = cms.records.get(key);
  if (!record && !cms.editing) return createElement(elementType, { ...props, ref: forwarded });
  const settings = record?.settings || {};
  if (settings.hidden && !cms.editing) return null;
  const kind = typeof elementType === "string" ? elementType : "a";
  const original = props.children;
  const nodes = Children.toArray(original);
  const texts = {};
  const siblings = [];
  const icons = [];
  nodes.forEach((child, index) => {
    if (typeof child === "string" || typeof child === "number") texts[index] = String(child);
    if (iconTypes.has(child?.type)) icons.push(index);
    if (child?.props?.cmsKey) siblings.push(slotOf(child.props));
  });
  const additions = containers.has(kind) && !props.dangerouslySetInnerHTML ? settings.additions || [] : [];
  if (!props.dangerouslySetInnerHTML && (nodes.length || additions.length)) {
    const children = nodes.map((child, index) => settings.icons?.[index] && iconTypes.has(child?.type)
      ? <img key={"cms-icon-"+index} src={settings.icons[index]} alt="" width="16" height="16" />
      : index in texts ? settings.texts?.[index] ?? child : child);
    if (settings.order) {
      const positions = children.flatMap((c,i) => c?.props?.cmsKey ? [i] : []);
      const rank = new Map(settings.order.map((v,i) => [v,i]));
      const sorted = positions.map(i => children[i]).sort((a,b) =>
        (rank.get(slotOf(a.props)) ?? Infinity) - (rank.get(slotOf(b.props)) ?? Infinity));
      positions.forEach((pos,i) => {children[pos] = sorted[i]});
    }
    props.children = [...children, ...additions.map((b,i) => addedBlock(b,i,["ul","ol"].includes(kind)))];
  }
  if (settings.htmlText !== undefined && props.dangerouslySetInnerHTML) {
    props.dangerouslySetInnerHTML = {__html: DOMPurify.sanitize(settings.htmlText, {ALLOWED_TAGS:["p","b","strong","em","i","br","ul","ol","li"], ALLOWED_ATTR:[]})};
  }
  if (settings.href !== undefined && kind === "a") props[elementType === "a" ? "href" : "to"] = settings.href;
  for (const attr of (kind === "img" ? ["src", "alt", "title"] : ["placeholder", "title"])) {
    if (settings[attr] !== undefined) props[attr] = settings[attr];
  }
  if (settings.background) props.style = {...props.style, backgroundImage: "url("+JSON.stringify(settings.background)+")"};
  if (cms.editing) {
    props["data-edit-slot"] = slot;
    if (settings.hidden) props["data-edit-hidden"] = "true";
    const meta = {scope, slot, key, kind, texts, siblings, icons, container: containers.has(kind),
      rich: props.dangerouslySetInnerHTML?.__html, src: props.src, alt: props.alt,
      href: props.href ?? props.to, placeholder: props.placeholder, title: props.title};
    props.ref = node => {
      if (node) editorNodes.set(node, meta);
      if (typeof forwarded === "function") forwarded(node);
      else if (forwarded) forwarded.current = node;
    };
  } else if (forwarded) props.ref = forwarded;
  return createElement(elementType, props);
});
