// Renders text with **double-asterisk** phrases emphasised.
const Highlighted = ({ text }) =>
    text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
        index % 2 === 1 ? (
            <strong key={index} className="font-semibold text-white">
                {part}
            </strong>
        ) : (
            part
        )
    );

export default Highlighted;
