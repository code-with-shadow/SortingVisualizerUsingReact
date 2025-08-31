export default function Sidebar({ selected, onSelect }) {
    return (
        <aside className="w-1/5 min-w-[180px] bg-[#000000] p-4 flex flex-col gap-4">
            <button
                className={`py-2 px-4 rounded ${selected === "bubble" ? "bg-cyan-400 text-[#0b1020]" : "bg-white text-[#0b1020]"}`}
                onClick={() => onSelect("bubble")}
            >
                Bubble Sort
            </button>
            <button
                className={`py-2 px-4 rounded ${selected === "selection" ? "bg-cyan-400 text-[#0b1020]" : "bg-white text-[#0b1020]"}`}
                onClick={() => onSelect("selection")}
            >
                Selection Sort
            </button>
            {/* Add more sort buttons here */}
        </aside>
    );
}
