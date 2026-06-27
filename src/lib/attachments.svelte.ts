import { mount, unmount, type Component, type ComponentProps } from "svelte";
import { on } from "svelte/events";

function isElement(node: Node): node is HTMLElement {
	return (node.nodeType === Node.ELEMENT_NODE);
}

function isButton(node: Node): node is HTMLButtonElement {
	return (node.nodeName === "BUTTON");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createPopover<T extends Component<any>>(popover: T, props?: ComponentProps<T>) {
	return (node: Node) => {
		if (!isElement(node)) return;

		const nextNode = node.childNodes[0];
		if (!isButton(nextNode)) return;

		let instance: Record<string, string> | null = null;

		let removeEscListener: () => void | undefined;
		let removeMouseListener: () => void | undefined;

		const removeMouseClick = on(nextNode, "mouseup", show);

		function hide() {
			if (instance === null) return;

			unmount(instance);
			instance = null;

			removeEscListener?.();
			removeMouseListener?.();
		}

		function show() {
			if (instance !== null) return;

			instance = mount(popover, {
				target: node as Element,
				props
			});

			removeEscListener = on(window, "keyup", (event: KeyboardEvent) => {
				if (event.key === "Escape") {
					hide();
				}
			});
			removeMouseListener = on(window, "mouseup", (event: MouseEvent) => {
				if (!node.contains(event.target as Node)) {
					hide();
				}
			});
		}

		return () => {
			removeEscListener?.();
			removeMouseListener?.();
			removeMouseClick();
		}
	}
}
