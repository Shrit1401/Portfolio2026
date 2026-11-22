"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Bounds = { left: number; top: number; right: number; bottom: number };
type Box = Bounds & { element: Element; clip: Bounds };
const PIXEL = 3;
const EXCLUDED = 'script, style, noscript, [hidden], [aria-hidden="true"], input, textarea, select, button, [contenteditable]:not([contenteditable="false"])';
const MEDIA = "img, video, canvas, svg";

/** Native selection owns text, copying, and select-all. The canvas only decorates edges. */
export default function SelectionPixels() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || pathname.startsWith("/studio")) return;
    const surface = canvas;
    const ctx = context;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let boxes: Box[] = [];
    let selectAll = false;
    let disposed = false;
    let painted = false;

    function clear() {
      if (!painted) return;
      ctx.clearRect(0, 0, surface.width, surface.height);
      painted = false;
    }

    function stop() {
      clearTimeout(timer);
      timer = undefined;
      boxes = [];
      clear();
    }

    function measure() {
      boxes = [];
      const selection = window.getSelection();
      const active = document.activeElement;
      if (!selection || selection.isCollapsed || !selection.rangeCount || selectAll || active?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
      const clips = new Map<Element, Bounds>();
      function addRect(rect: DOMRect, element: Element) {
        let clip = clips.get(element);
        if (!clip) {
          clip = { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
          for (let ancestor: Element | null = element.matches(MEDIA) ? element.parentElement : element; ancestor; ancestor = ancestor.parentElement) {
            const style = getComputedStyle(ancestor);
            const clipX = style.overflowX !== "visible";
            const clipY = style.overflowY !== "visible";
            if (!clipX && !clipY) continue;
            const bounds = ancestor.getBoundingClientRect();
            if (clipX) {
              clip.left = Math.max(clip.left, bounds.left);
              clip.right = Math.min(clip.right, bounds.right);
            }
            if (clipY) {
              clip.top = Math.max(clip.top, bounds.top);
              clip.bottom = Math.min(clip.bottom, bounds.bottom);
            }
          }
          clips.set(element, clip);
        }
        const box = { left: Math.max(rect.left, clip.left), top: Math.max(rect.top, clip.top), right: Math.min(rect.right, clip.right), bottom: Math.min(rect.bottom, clip.bottom), element, clip };
        if (box.right - box.left < 1 || box.bottom - box.top < 1) return;
        const line = boxes.find((b) => b.element === element && Math.abs(b.top - box.top) < 2 && Math.abs(b.bottom - box.bottom) < 2 && box.left <= b.right + 2 && box.right >= b.left - 2);
        if (line) {
          line.left = Math.min(line.left, box.left);
          line.right = Math.max(line.right, box.right);
        } else boxes.push(box);
      }

      for (let index = 0; index < selection.rangeCount; index++) {
        const selected = selection.getRangeAt(index);
        const root = selected.commonAncestorContainer;
        // Broad document selections retain the native highlight without scanning the page.
        if (root === document || root === document.body || root === document.documentElement) {
          boxes = [];
          return;
        }
        const walker = document.createTreeWalker(
          root.nodeType === Node.TEXT_NODE ? root.parentNode! : root,
          NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
          { acceptNode(node) {
            if (node instanceof Element) {
              if (node.matches(EXCLUDED) || !selected.intersectsNode(node)) return NodeFilter.FILTER_REJECT;
              if (node.matches(MEDIA)) return NodeFilter.FILTER_ACCEPT;
              return NodeFilter.FILTER_SKIP;
            }
            return node.textContent?.trim() && selected.intersectsNode(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
          } },
        );
        let node: Node | null;
        let visited = 0;
        while ((node = walker.nextNode())) {
          // Large article selections also fall back entirely, rather than animating a cutoff.
          if (++visited > 2000 || boxes.length >= 500) {
            boxes = [];
            return;
          }
          const element = node instanceof Element ? node : node.parentElement;
          if (!element || element.closest(EXCLUDED)) continue;
          const style = getComputedStyle(element);
          if (style.visibility !== "visible" || style.userSelect === "none" || style.display === "none") continue;
          if (node instanceof Element) {
            if (node.matches(MEDIA)) addRect(node.getBoundingClientRect(), node);
            continue;
          }
          const range = document.createRange();
          range.selectNodeContents(node);
          if (node === selected.startContainer) range.setStart(node, selected.startOffset);
          if (node === selected.endContainer) range.setEnd(node, selected.endOffset);
          for (const rect of range.getClientRects()) addRect(rect, element);
        }
      }
    }

    function paint() {
      clear();
      boxes = boxes.filter((box) => box.element.isConnected);
      if (!boxes.length || reducedMotion.matches || document.hidden) return;
      const phase = performance.now() / 140;
      const colors = new Map<Element, string>();
      let pixels = 0;
      function fringe(x: number, y: number, dx: number, dy: number, clip: Bounds) {
        const along = dx === 0 ? x : y;
        const wave = Math.sin(along / 9 - phase * (dx + dy)) + 0.5 * Math.sin(along / 4.5 + phase * 1.3);
        const depth = Math.max(0, Math.min(3, Math.round(1 + wave)));
        for (let step = 0; step < depth; step++) {
          if (pixels++ > 12000) break;
          const px = Math.round(x + dx * step * PIXEL);
          const py = Math.round(y + dy * step * PIXEL);
          if (px < clip.left || py < clip.top || px + PIXEL > clip.right || py + PIXEL > clip.bottom) continue;
          if (boxes.some((b) => px + PIXEL > b.left && px < b.right && py + PIXEL > b.top && py < b.bottom)) break;
          ctx.fillRect(px, py, PIXEL, PIXEL);
          painted = true;
        }
      }
      for (const box of boxes) {
        if (!box.element.isConnected) continue;
        let color = colors.get(box.element);
        if (!color) {
          color = getComputedStyle(box.element).getPropertyValue("--selection-background").trim() || "#000";
          colors.set(box.element, color);
        }
        ctx.fillStyle = color;
        for (let x = box.left; x < box.right; x += PIXEL) {
          fringe(x, box.top - PIXEL, 0, -1, box.clip);
          fringe(x, box.bottom, 0, 1, box.clip);
        }
        for (let y = box.top; y < box.bottom; y += PIXEL) {
          fringe(box.left - PIXEL, y, -1, 0, box.clip);
          fringe(box.right, y, 1, 0, box.clip);
        }
        if (pixels > 12000) break;
      }
    }

    function animate() {
      timer = undefined;
      paint();
      if (boxes.length && !document.hidden && !reducedMotion.matches) timer = setTimeout(animate, 50);
    }

    function refresh() {
      if (disposed) return;
      if (document.hidden || reducedMotion.matches || !window.getSelection()?.rangeCount || window.getSelection()?.isCollapsed) {
        cancelAnimationFrame(frame);
        frame = 0;
        stop();
        return;
      }
      // Coalesce scroll/selection events; scrolling never restarts the animation clock.
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
        if (!boxes.length) stop();
        else {
          paint();
          if (!timer) timer = setTimeout(animate, 50);
        }
      });
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      surface.width = Math.round(innerWidth * ratio);
      surface.height = Math.round(innerHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      refresh();
    }

    function keydown(event: KeyboardEvent) {
      selectAll = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a";
      // Do not preventDefault: selection and copying remain native, including in forms.
      refresh();
    }
    function pointerdown() { selectAll = false; }

    resize();
    document.fonts.ready.then(refresh);
    document.addEventListener("selectionchange", refresh);
    document.addEventListener("visibilitychange", refresh);
    document.addEventListener("keydown", keydown);
    document.addEventListener("focusin", refresh);
    document.addEventListener("pointerdown", pointerdown);
    window.addEventListener("scroll", refresh, { passive: true, capture: true });
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", refresh);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      stop();
      document.removeEventListener("selectionchange", refresh);
      document.removeEventListener("visibilitychange", refresh);
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("focusin", refresh);
      document.removeEventListener("pointerdown", pointerdown);
      window.removeEventListener("scroll", refresh, true);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", refresh);
    };
  }, [pathname]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] h-full w-full" />;
}
