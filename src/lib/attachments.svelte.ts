import { mount, unmount, type Component, type ComponentProps } from "svelte";
import { on } from "svelte/events";

export function addListener(callback: () => void) {
	return (node: Node) => {
		const nextNode = node.childNodes[0];
		if (nextNode && nextNode.nodeName === "BUTTON") {
			const off = on(nextNode, "mouseup", callback);

			return () => {
				off();
			}
		}
	}
}

export function createPopover<T extends Component>(popover: T, props?: ComponentProps<T>) {
	return (node: Node) => {
		const nextNode = node.childNodes[0];
		console.log(nextNode);
		if (nextNode.nodeName !== "BUTTON") {
			return;
		}

		let visible = false;

		let removeEscListener: () => void | undefined;
		const removeMouseClick = on(nextNode, "mouseup", show);

		function hide() {
			if (!visible) {
				return;
			}
			visible = false;
			nextNode.nextSibling?.remove();
			node.lastChild?.remove();
			removeEscListener?.();
		}

		function escListener(event: KeyboardEvent) {
			if (event.key === "Escape") {
				hide();
			}
		}

		function show() {
			if (visible) {
				return;
			}
			visible = true;
			mount(popover, {
				target: node,
				props
			});
			removeEscListener = on(window, "keyup", escListener);
		}

		return () => {
			removeEscListener?.();
			removeMouseClick();
		}
	}
}
