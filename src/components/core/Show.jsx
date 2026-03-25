import { Children } from "react";

/**
 * The `Show` component allows conditional rendering of its children based on their `isTrue` prop.
 * It works similarly to an `if else-if else` statement in traditional programming.
 *
 * @component Show
 * @param {React.ReactNode} props.children - The child components, typically `Show.If`, `Show.ElseIf` & `Show.Else`.
 * @param {Boolean} props.children.isTrue - The condition that determines if the child should be rendered.
 * @returns {React.ReactNode} The first child with `isTrue` set to `true`, or the `Show.Else` child if no `isTrue` condition is met.
 *
 * @example
 * <Show>
 *   <Show.If isTrue={condition1}>
 *     Render if condition1 is true
 *   </Show.If>
 *   <Show.ElseIf isTrue={condition2}>
 *     Render if condition1 is false and condition2 is true
 *   </Show.ElseIf>
 *   <Show.Else>
 *     Render if none of the above conditions are true
 *   </Show.Else>
 * </Show>
 */
export default function Show({ children }) {
    let firstTruthyBranch = null;
    let elseBranch = null;
    let hasMatched = false;

    // Iterate over the children in order, simulating if/else-if/else
    Children.forEach(children, child => {
        if (!child) return;

        const displayName = child.type && child.type.displayName;

        // Capture the else branch (rendered if nothing matched)
        if (displayName === "Show.Else") {
            elseBranch = child;
            return;
        }

        // Only consider If/ElseIf until the first match
        if ((displayName === "Show.If" || displayName === "Show.ElseIf") && !hasMatched) {
            const { isTrue } = child.props || {};
            if (isTrue) {
                firstTruthyBranch = child;
                hasMatched = true;
            }
        }
    });

    // Render the first matching branch, otherwise the else branch, otherwise nothing
    return firstTruthyBranch || elseBranch || null;
}

/**
 *
 *  `Show.If` is a conditional rendering component that renders its children if `isTrue` is `true`.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {boolean} props.isTrue - The condition that determines if the children should be rendered.
 * @param {React.ReactNode} props.children - The content to render if `isTrue` is `true`.
 * @returns {React.ReactNode} The rendered children or `null` if `isTrue` is `false`.
 */
Show.If = ({ isTrue, children }) => (isTrue ? children : null);
Show.If.displayName = "Show.If";

/**
 * `Show.ElseIf` is similar to `Show.If`, but is intended for use after a `Show.If` in the conditional chain.
 * It renders its children if `isTrue` is `true` and no previous conditions were met.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {boolean} props.isTrue - The condition that determines if the children should be rendered.
 * @param {React.ReactNode} props.children - The content to render if `isTrue` is `true`.
 * @returns {React.ReactNode} The rendered children or `null` if `isTrue` is `false`.
 */
Show.ElseIf = ({ isTrue, children }) => (isTrue ? children : null);
Show.ElseIf.displayName = "Show.ElseIf";

/**
 * `Show.Else` is a fallback rendering component that renders its children if no previous `isTrue` conditions were met.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {React.ReactNode} props.children - The content to render if no previous conditions were met.
 * @returns {React.ReactNode} The rendered children.
 */
Show.Else = ({ children }) => children;
Show.Else.displayName = "Show.Else";
