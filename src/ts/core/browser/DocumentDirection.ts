/**
 * Document direction from `<html dir>`, never from a computed style: the attribute read costs no style
 * recalculation, and WordPress's `language_attributes()` prints `dir` only for an RTL locale, so a
 * missing attribute is `ltr`. Pass the document in question when it is not the global one: a fetched
 * page, a preview frame.
 */
export const documentDirection = (doc: Document = document): "ltr" | "rtl" =>
	doc.documentElement.dir === "rtl" ? "rtl" : "ltr";

export const isRtl = (doc: Document = document): boolean =>
	documentDirection(doc) === "rtl";

/**
 * `1` in LTR, `-1` in RTL: the multiplier for a physical inline offset authored against LTR
 * (`x * inlineSign()`).
 */
export const inlineSign = (doc: Document = document): 1 | -1 =>
	isRtl(doc) ? -1 : 1;
