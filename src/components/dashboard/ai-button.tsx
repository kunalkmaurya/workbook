export function AiButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-expanded={isOpen}
      onClick={onClick}
      type="button"
      className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 border-l border-[#393939] px-5 text-sm font-medium transition ${
        isOpen
          ? "bg-[#262626] text-white"
          : "bg-[#0F62FE] text-white hover:bg-[#0353E9]"
      }`}
    >
      <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 24 24">
        <path
          d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.75"
        />
      </svg>
      <span>{isOpen ? "Close AI" : "Ask AI"}</span>
    </button>
  );
}
