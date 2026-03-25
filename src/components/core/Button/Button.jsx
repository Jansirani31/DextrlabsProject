"use client";
import Link from "next/link";
import PropTypes from "prop-types";
import Show from "../Show";
import { motion } from "framer-motion";

/**
 * Button component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.label - The label for the button. (Required)
 * @param {string} props.icon - The icon for the button. (Optional)
 * @param {number} props.iconSize - Width and height of the icon. (Optional)
 * @param {'start' | 'end'} [props.iconPosition='end'] - Placement of the icon (Before or After the text). (Optional)
 * @param {'primary' | 'error' | 'default'} [props.variant='primary'] - The button variant.
 * @param {'dark' | 'light'} [props.theme='dark'] - The button theme.
 * @param {string} [props.width] - The button width.
 * @param {string} [props.height] - The button height.
 * @param {string} [props.padding] - The button padding.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {Function} [props.onClick] - Click event handler.
 * @param {string} [props.classNames=``] - Additional tailwind classnames can be provided for further customization.
 * @param {string} props.variant -  To decide color variant.
 *
 * @returns {JSX.Element} The rendered button.
 */
export default function Button({
  type = "button",
  label,
  variant,
  icon,
  key = 'button',
  iconPosition = "start",
  id = "button",
  disabled = false,
  onClick,
  classNames = "",
  paddingX = 2,
  paddingY = 1,
  href,
  iconAnimate,
  containerStyles,
  size = 'md',
  ...props
}) {
   const sizesList = {
    sm: "h-fit py-3 px-4 text-sm text-center",
    md: "w-40 h-12 text-base text-center",
    lg: "w-44 h-14 text-lg text-center",
    icon: "h-10 w-10 p-0 gap-0",
  }
    const btnVarients = variant === 'grey' ? 'bg-dl-brand-grey shadow-[0_0_15px_rgba(75,85,99,0.8)]  shadow-[inset_0_0_2px_rgba(255,255,255,0.5)]  hover:shadow-[0_0_25px_rgba(75,85,99,0.9),0_0_50px_rgba(75,85,99,0.6)] transition-shadow duration-300' :  'bg-dl-brand-blue shadow-[inset_0_0_7px_rgba(255,255,255,0.8)] hover:shadow-[0_0_10px_rgba(59,130,246,0.5),0_0_30px_rgba(59,130,246,0.6)] transition-shadow duration-300'
    
    const btnSize = sizesList[size]
  return (
    <motion.div
    initial={props.initial}
    variants={props.variants}
    animate={props.animate}
    whileInView={props.whileInView}
    className={containerStyles}
    viewport={props.viewport}
  >
    <Show>
      <Show.If isTrue={Boolean(href)}>
        <Link  
          key={key}
          id={id}
          href={href}
          >
          <button 
          className={`${btnVarients} ${btnSize} btn-css px-${paddingX} py-${paddingY} varient-grey`}
          disabled={disabled}>
            {icon !== null && icon !== undefined && iconPosition === 'start' && icon}
              <p className="text-white">
                {label}
              </p>
            {icon !== null && icon !== undefined && iconPosition === 'end' &&  icon}
          </button>
        </Link>
      </Show.If>
      <Show.Else>
      <button 
      key={key}
      id={id}
      className={`${btnVarients} ${btnSize} btn-css px-${paddingX} py-${paddingY}`}
      onClick={onClick}
      disabled={disabled}>
            {icon !== null && icon !== undefined && iconPosition === 'start' && icon}
              <p className="text-white">
                {label}
              </p>
            {icon !== null && icon !== undefined && iconPosition === 'end' &&  icon}
      </button>
      </Show.Else>
    </Show>
  </motion.div>
  );
}

Button.propTypes = {
  type: PropTypes.oneOf(["button", "reset", "submit"]),
  label: PropTypes.string.isRequired || PropTypes.node.isRequired,
  icon: PropTypes.string,
  iconSize: PropTypes.number,
  iconPosition: PropTypes.oneOf(["start", "end"]),
  width: PropTypes.number,
  height: PropTypes.number,
  paddingX: PropTypes.number,
  paddingY: PropTypes.number,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  classNames: PropTypes.string,
  id: PropTypes.string
};
