"use client";

import { hideModal, selectModal } from "@/redux/slices/modalSlice";
import { useDispatch, useSelector } from "react-redux";

import { AnimatePresence } from "framer-motion";
import Portal from "../Portal";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), {
    ssr: false,
});

function Modal() {
    const { modalVariant, open, closable, showConfetti } = useSelector(selectModal);
    const dispatch = useDispatch();

    function handlePortalClose() {
        if (closable) {
            dispatch(hideModal())
        }
    }

    let map = new Map();

    // Add all the modals to the map. The key is the modalVariant and the value is the component.
    // This will allow us to easily get the component based on the modalVariant.

    return (
        // Animate presence will allow the modal to perform the exit animtation before unmounting the modal.
        <AnimatePresence>
            {open ? <Portal wrapperId="space-portal">
                <div className="modal-root">
                    <div className="wrapper" onClick={handlePortalClose} />
                    <ModalConfetti showConfetti={showConfetti} />
                    {map.get(modalVariant)}
                </div>
            </Portal> : null}
        </AnimatePresence>
    )
}

export default Modal;

function ModalConfetti({ showConfetti }) {
    if (typeof window === "undefined") return null;

    if (!showConfetti) return null;

    return (
        <div className="w-screen h-screen fixed top-0 left-0 z-50 ">
            <Confetti
                className="w-full h-full"
                width={window?.innerWidth}
                height={window?.innerHeight}
            />
        </div>
    );
}
