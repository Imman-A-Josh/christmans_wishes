import { useEffect, useState } from "react";
import "./ChristmasWish.css";

const messages = [
    "Hey… just take a moment 🎄",
    "This year wasn’t easy for everyone…",
    "But one thing stayed constant ",
    "Family, friends, and the love we share ❤️",
    "The laughs we had, the support we gave,",
    "And the memories we created together",
    "Merry Christmas 🎄",
];

const gifts = [
    "Thank you for always being there ❤️",
    "Life is better because of you 😄",
    "Stay healthy, stay happy 🎄",
    "You mean more to me than you know 🤍",
];

export default function ChristmasWish() {
    const [index, setIndex] = useState(0);
    const [showGift, setShowGift] = useState(false);
    const [giftText, setGiftText] = useState("");

    useEffect(() => {
        if (index < messages.length - 1) {
            const timer = setTimeout(() => {
                setIndex(index + 1);
            }, 6000);
            return () => clearTimeout(timer);
        }
    }, [index]);

    const openGift = () => {
        const random = gifts[Math.floor(Math.random() * gifts.length)];
        setGiftText(random);
        setShowGift(true);
    };

    return (
        <div className="christmas-container">
            <div className="snow" />

            <div className="content">
                <h1 className="hero-text fade-in">{messages[index]}</h1>

                {index === messages.length - 1 && (
                    <>
                        <p className="sub">
                            Wishing you peace, good health, and beautiful moments ahead ✨
                        </p>
                        <p className="from">– From Imman Josh ❤️</p>

                        <button className="gift-btn" onClick={openGift}>
                            🎁 Open a Small Christmas Gift
                        </button>

                        {showGift && <div className="gift-text">{giftText}</div>}
                    </>
                )}
            </div>
        </div>
    );
}
