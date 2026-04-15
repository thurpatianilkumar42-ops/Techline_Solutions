import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, C as CONTACT_INFO, M as Mail, P as Phone, b as Linkedin, u as ue } from "./index-DM6iciQ7.js";
import { B as Badge } from "./badge-BrBmV6gF.js";
import { P as Primitive, M as MessageCircle } from "./index-kMyl69Aa.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-BiUELDnN.js";
import "./index-CAHB0XQe.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$8);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" }
  ]
];
const Facebook = createLucideIcon("facebook", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]
];
const Instagram = createLucideIcon("instagram", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
      key: "pff0z6"
    }
  ]
];
const Twitter = createLucideIcon("twitter", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function handleRipple(e) {
  const btn = e.currentTarget;
  const span = document.createElement("span");
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  span.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;background:rgba(99,102,241,0.2);border-radius:50%;transform:scale(0);animation:ripple 0.6s linear;pointer-events:none;z-index:10`;
  btn.style.position = "relative";
  btn.style.overflow = "hidden";
  btn.appendChild(span);
  setTimeout(() => span.remove(), 700);
}
const SERVICES = [
  "Website Development",
  "Mobile App Development",
  "SEO & Digital Marketing",
  "E-Commerce Development",
  "Custom Software",
  "Cloud & Hosting",
  "IT Consulting",
  "Other"
];
const SOCIAL_LINKS = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com" }
];
const WHATSAPP_URL = `https://wa.me/${CONTACT_INFO.whatsapp}`;
function InfoCard({
  icon: Icon,
  label,
  value,
  href,
  delay = 0,
  color = "#4f46e5"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 14 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.42, delay },
      onClick: handleRipple,
      className: "flex items-start gap-3 p-4 rounded-xl bg-white cursor-pointer relative overflow-hidden",
      style: {
        boxShadow: "0 2px 10px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.boxShadow = `0 8px 24px -4px ${color}20`;
        e.currentTarget.style.transform = "translateY(-2px)";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.boxShadow = "0 2px 10px -2px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)";
        e.currentTarget.style.transform = "translateY(0)";
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "p-2.5 rounded-lg shrink-0",
            style: { background: `${color}15` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4", style: { color } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5", children: label }),
          href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href,
              target: href.startsWith("http") ? "_blank" : void 0,
              rel: href.startsWith("http") ? "noopener noreferrer" : void 0,
              className: "text-slate-700 font-medium hover:text-indigo-600 transition-colors duration-200 break-all text-sm",
              children: value
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-700 font-medium break-words text-sm", children: value })
        ] })
      ]
    }
  );
}
function MapPlaceholder() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay: 0.1 },
      className: "relative rounded-2xl overflow-hidden h-52",
      style: { boxShadow: "0 4px 20px -4px rgba(0,0,0,0.1)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "iframe",
          {
            title: "Techline Solutions - Sangareddy, Telangana",
            src: "https://maps.google.com/maps?q=Sangareddy+bypass+502296+Telangana&t=&z=14&ie=UTF8&iwloc=&output=embed",
            className: "w-full h-full border-0",
            loading: "lazy",
            allowFullScreen: true
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none bg-gradient-to-t from-white/40 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 left-3 flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-slate-100", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-indigo-500 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-slate-700", children: "Sangareddy, Telangana 502296" })
        ] })
      ]
    }
  );
}
const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: ""
};
function ContactForm() {
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [submitted, setSubmitted] = reactExports.useState(false);
  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    const subject = encodeURIComponent(
      `[Techline Solutions] ${form.service || "Enquiry"} – ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}

Message:
${form.message}`
    );
    await new Promise((r) => setTimeout(r, 800));
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitting(false);
    setSubmitted(true);
    ue.success("Email client opened! We'll reply within 4 hours.", {
      duration: 5e3
    });
  }
  const isValid = form.name.trim() && form.email.trim() && form.service && form.message.trim();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: 28 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true },
      transition: { duration: 0.55 },
      className: "bg-white rounded-2xl p-6 md:p-8 relative overflow-hidden",
      style: {
        boxShadow: "0 8px 32px -8px rgba(79,70,229,0.15), 0 0 0 1px rgba(79,70,229,0.06)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-20",
            style: { background: "radial-gradient(circle, #818cf8, transparent)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-slate-800 mb-1 relative", children: "Send Us a Message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-500 mb-6 relative", children: "Fill in the details — we'll respond within 24 hours." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.94 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0 },
            className: "flex flex-col items-center text-center gap-4 py-10",
            "data-ocid": "contact.form.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-12 h-12 text-[#25D366]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-display font-bold text-slate-800", children: "Message Ready!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-500 text-sm max-w-xs", children: "Your email client has been opened. Or reach us instantly on WhatsApp." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-wrap justify-center mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: WHATSAPP_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    onClick: handleRipple,
                    className: "relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm",
                    "data-ocid": "contact.form.whatsapp_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                      " Chat on WhatsApp"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setSubmitted(false);
                      setForm(EMPTY_FORM);
                    },
                    className: "relative overflow-hidden px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-500 hover:text-slate-800 hover:border-indigo-300 transition-colors duration-200",
                    "data-ocid": "contact.form.reset_button",
                    children: "Send Another"
                  }
                )
              ] })
            ]
          },
          "success"
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.form,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            onSubmit: handleSubmit,
            className: "space-y-4 relative",
            "data-ocid": "contact.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "cf-name",
                      className: "text-[10px] font-bold uppercase tracking-widest text-slate-400",
                      children: "Full Name *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "cf-name",
                        placeholder: "Anil Kumar",
                        value: form.name,
                        onChange: (e) => set("name", e.target.value),
                        required: true,
                        className: "pl-9 bg-slate-50 border-slate-200 h-10 focus:border-indigo-400 focus:ring-indigo-400/20 text-slate-800",
                        "data-ocid": "contact.name_input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "cf-email",
                      className: "text-[10px] font-bold uppercase tracking-widest text-slate-400",
                      children: "Email Address *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "cf-email",
                        type: "email",
                        placeholder: "you@example.com",
                        value: form.email,
                        onChange: (e) => set("email", e.target.value),
                        required: true,
                        className: "pl-9 bg-slate-50 border-slate-200 h-10 focus:border-indigo-400 text-slate-800",
                        "data-ocid": "contact.email_input"
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "cf-phone",
                      className: "text-[10px] font-bold uppercase tracking-widest text-slate-400",
                      children: "Phone Number"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "cf-phone",
                        type: "tel",
                        placeholder: "+91 83330 66784",
                        value: form.phone,
                        onChange: (e) => set("phone", e.target.value),
                        className: "pl-9 bg-slate-50 border-slate-200 h-10 focus:border-indigo-400 text-slate-800",
                        "data-ocid": "contact.phone_input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[10px] font-bold uppercase tracking-widest text-slate-400", children: "Service Required *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      value: form.service,
                      onChange: (e) => set("service", e.target.value),
                      required: true,
                      className: "w-full h-10 px-3 rounded-md bg-slate-50 border border-slate-200 text-sm text-slate-700 focus:outline-none focus:border-indigo-400 transition-colors duration-200 appearance-none",
                      "data-ocid": "contact.service_select",
                      style: { backgroundImage: "none" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a service…" }),
                        SERVICES.map((svc) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: svc, children: svc }, svc))
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-3 bottom-2.5 w-4 h-4 text-slate-400 pointer-events-none" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "cf-message",
                    className: "text-[10px] font-bold uppercase tracking-widest text-slate-400",
                    children: "Message / Project Description *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "cf-message",
                    placeholder: "Tell us about your project, timeline, and requirements…",
                    value: form.message,
                    onChange: (e) => set("message", e.target.value),
                    required: true,
                    rows: 4,
                    className: "bg-slate-50 border-slate-200 resize-none focus:border-indigo-400 text-slate-700",
                    "data-ocid": "contact.message_textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    type: "submit",
                    disabled: !isValid || submitting,
                    whileHover: { scale: isValid ? 1.02 : 1 },
                    whileTap: { scale: 0.95 },
                    onClick: (e) => handleRipple(e),
                    className: "relative overflow-hidden flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed",
                    style: {
                      background: "linear-gradient(135deg, #4f46e5, #0ea5e9)"
                    },
                    "data-ocid": "contact.form.submit_button",
                    children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" }),
                      "Sending…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                      "Send Message"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: WHATSAPP_URL,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    onClick: handleRipple,
                    className: "relative overflow-hidden flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20C05C] transition-colors duration-200",
                    "data-ocid": "contact.form.whatsapp_alt_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                      " Chat Instead"
                    ]
                  }
                )
              ] })
            ]
          },
          "form"
        ) })
      ]
    }
  );
}
function QuickContactSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-14",
      style: { background: "#f0f4ff" },
      "data-ocid": "contact.quick.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 18 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.48 },
            className: "text-center mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-slate-800 mb-2", children: "Reach Us Instantly" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-500 text-sm", children: "Pick your preferred channel — we respond quickly across all of them." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.a,
            {
              href: WHATSAPP_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: 0 },
              whileHover: { scale: 1.04, y: -3 },
              whileTap: { scale: 0.95 },
              onClick: handleRipple,
              className: "relative overflow-hidden flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base bg-[#25D366] text-white shadow-lg",
              "data-ocid": "contact.quick.whatsapp_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
                " WhatsApp Us Now"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.a,
            {
              href: `mailto:${CONTACT_INFO.email}`,
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: 0.1 },
              whileHover: { scale: 1.04, y: -3 },
              whileTap: { scale: 0.95 },
              onClick: handleRipple,
              className: "relative overflow-hidden flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base text-white shadow-lg",
              style: { background: "linear-gradient(135deg, #4f46e5, #0ea5e9)" },
              "data-ocid": "contact.quick.email_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-5 h-5" }),
                " Email Us"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.a,
            {
              href: `tel:+91${CONTACT_INFO.phone}`,
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: 0.2 },
              whileHover: { scale: 1.04, y: -3 },
              whileTap: { scale: 0.95 },
              onClick: handleRipple,
              className: "relative overflow-hidden flex items-center gap-3 px-7 py-3.5 rounded-2xl font-bold text-base bg-white text-slate-700 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200",
              "data-ocid": "contact.quick.call_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5" }),
                " Call Us"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function BottomCTA() {
  const consultMsg = encodeURIComponent(
    "Hi Techline Solutions! I'd like to book a free 15-minute consultation."
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "py-16 bg-white relative overflow-hidden",
      "data-ocid": "contact.cta.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none",
            style: { background: "radial-gradient(circle, #4f46e5, transparent)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-6 text-center relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-indigo-50 text-indigo-600 border-indigo-100", children: "Free Consultation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-display font-extrabold text-slate-800 mb-4", children: "Not sure where to start?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-slate-500 mb-10 max-w-xl mx-auto", children: "Schedule a free 15-minute consultation call with our team. We'll understand your goals and suggest the best technology solution — no commitment needed." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.a,
                {
                  href: `${WHATSAPP_URL}?text=${consultMsg}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  whileHover: { scale: 1.05 },
                  whileTap: { scale: 0.95 },
                  onClick: handleRipple,
                  className: "relative overflow-hidden inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-lg bg-[#25D366] text-white shadow-lg animate-whatsapp",
                  "data-ocid": "contact.cta.book_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-6 h-6" }),
                    "Book Free Consultation"
                  ]
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
function ContactPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "pt-24 pb-0 page-enter",
      style: { background: "#f8fafc" },
      "data-ocid": "contact.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "relative overflow-hidden py-16 md:py-24",
            style: {
              background: "linear-gradient(135deg, #ffffff 0%, #f0f4ff 50%, #e8f0fe 100%)"
            },
            "data-ocid": "contact.hero.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-0 overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -top-12 left-1/4 h-56 w-56 rounded-full opacity-40 blur-3xl",
                    style: {
                      background: "radial-gradient(circle, #818cf8, transparent)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-8 right-1/4 h-48 w-48 rounded-full opacity-30 blur-3xl",
                    style: {
                      background: "radial-gradient(circle, #38bdf8, transparent)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-10 right-12 w-9 h-9 rounded-xl opacity-20 animate-bounce",
                    style: {
                      background: "linear-gradient(135deg, #4f46e5, #818cf8)",
                      animationDuration: "3s"
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 text-center relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: -10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.45 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-indigo-50 text-indigo-600 border-indigo-100", children: "Contact Us" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.h1,
                  {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.55, delay: 0.1 },
                    className: "text-4xl md:text-5xl font-display font-extrabold text-slate-800 mb-5 leading-tight",
                    children: [
                      "Get In",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent", children: "Touch" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0, y: 14 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.55, delay: 0.2 },
                    className: "text-lg text-slate-500 max-w-2xl mx-auto",
                    children: "Ready to start your project? Let's talk about your goals and how we can help you build something exceptional."
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "py-12",
            style: { background: "#f8fafc" },
            "data-ocid": "contact.main.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 14 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.42 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-slate-800 mb-1", children: "Contact Information" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-500", children: "Reach us through any of the channels below." })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoCard,
                    {
                      icon: Mail,
                      label: "Email",
                      value: CONTACT_INFO.email,
                      href: `mailto:${CONTACT_INFO.email}`,
                      delay: 0.04,
                      color: "#4f46e5"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoCard,
                    {
                      icon: Phone,
                      label: "Phone",
                      value: `+91 ${CONTACT_INFO.phone}`,
                      href: `tel:+91${CONTACT_INFO.phone}`,
                      delay: 0.08,
                      color: "#0ea5e9"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoCard,
                    {
                      icon: MessageCircle,
                      label: "WhatsApp",
                      value: "Chat with us",
                      href: WHATSAPP_URL,
                      delay: 0.12,
                      color: "#25D366"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoCard,
                    {
                      icon: MapPin,
                      label: "Address",
                      value: CONTACT_INFO.address,
                      delay: 0.16,
                      color: "#f59e0b"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoCard,
                    {
                      icon: User,
                      label: "CEO",
                      value: CONTACT_INFO.ceo,
                      delay: 0.2,
                      color: "#8b5cf6"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoCard,
                    {
                      icon: Clock,
                      label: "Hours",
                      value: "Mon–Sat, 9 AM – 6 PM",
                      delay: 0.24,
                      color: "#ec4899"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 12 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.42, delay: 0.28 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3", children: "Follow Us" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: SOCIAL_LINKS.map(({ icon: Icon, label, href }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.a,
                        {
                          href,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "aria-label": label,
                          whileHover: { scale: 1.12, y: -2 },
                          whileTap: { scale: 0.9 },
                          onClick: handleRipple,
                          className: "relative overflow-hidden p-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 text-slate-500 transition-all duration-200",
                          "data-ocid": `contact.social.${label.toLowerCase().split(" ")[0]}_link`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
                        },
                        label
                      )) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPlaceholder, {})
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ContactForm, {})
            ] }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(QuickContactSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BottomCTA, {})
      ]
    }
  );
}
export {
  ContactPage
};
