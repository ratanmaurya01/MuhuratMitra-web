const PanditAvatar = ({ image, name, size = "size-32" }) => {
    return (
        <div
            className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-[#f8ead9] bg-[#f8ead9]`}
        >
            {image ? (
                <img
                    src={image}
                    alt={name || "Pandit"}
                    className="h-full w-full object-cover"
                />
            ) : (
                <span className="font-serif text-5xl font-bold uppercase text-[#8b2929]">
                    {name?.trim()?.charAt(0) || "P"}
                </span>
            )}
        </div>
    );
};
export default PanditAvatar;