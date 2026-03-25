"use client";

import { hideModal, selectModal } from "@/redux/slices/modalSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLayoutEffect, useState } from "react";

import { createPortal } from "react-dom";

/**
 * @typedef {Object} PortalProps
 * @property {ReactNode} children - The Component to be rendered inside the portal.
 * @property {string} [wrapperId="sample-portal"] - Each portal should have its own ID to be distinguished from each other.
 */

/**
 * @version 0.1.1
 * Renders a portal component that takes the children outside the normal body rendering.
 * 
 * @param {PortalProps} props - The props for the Portal component.
 * @returns {JSX.Element} The Portal version of the provided `children`.
 */
export default function Portal({ children, wrapperId = "sample-portal" }) {
    const dispatch = useDispatch();
    const { closable } = useSelector(selectModal);

    const [wrapper, setWrapper] = useState();

    /**
     * The useLayoutEffect hook is similar to useEffect, but it runs synchronously after all DOM mutations.
     * It is useful for performing operations that require access to the DOM, such as measuring elements or applying styles.
     */
    useLayoutEffect(() => {
        let element = document.getElementById(wrapperId);
        let created = false;
        if (!element) {
            created = true;
            const wrapper = document.createElement('div');
            wrapper.setAttribute("id", wrapperId);
            document.body.appendChild(wrapper);
            element = wrapper;
        }

        setWrapper(element);

        // Add the event listener for the Escape key press to close the modal only if the modal is set as closable.
        // If the modal is a non-dismissible modal, the user should not be able to close it.
        if (closable) {
            document.addEventListener("keydown", handleEscapeKeypress);
        }
        document.body.style.overflow = 'hidden';

        /**
         * Handles the keydown event and checks if the Escape key was pressed.
         * If the Escape key was pressed, it dispatches the hideModal action.
         * 
         * @param {KeyboardEvent} e - The keyboard event object.
         */
        function handleEscapeKeypress(e) {
            if (e.code === 'Escape') {
                dispatch(hideModal());
            }
        }

        return () => {
            if (created && element?.parentNode) {
                element.parentNode.removeChild(element);
            }
            document.removeEventListener("keydown", handleEscapeKeypress);
            document.body.style.overflow = 'auto';
        }

    }, [wrapperId, dispatch, closable]);

    if (!wrapper) return null;

    return createPortal(children, wrapper)

}