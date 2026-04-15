"use client";

export default function Button({
  children,
  clickHandler,
  disabled,
  variant
}: any) {
  return (
    <button onClick={clickHandler} disabled={disabled}>
      {children}
    </button>
  );
}