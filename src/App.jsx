import { useState, useEffect } from 'react';

import InfoChip from './components/infoChip/infoChip';
import CardItem from './components/cardItem/cardItem';

import './App.scss';
import data from '../src/assets/data.js';

const shuffle = (array) => {
    const tmp = [...array];
    for (let i = tmp.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tmp[i], tmp[j]] = [tmp[j], tmp[i]];
    }
    return tmp;
};

function App() {
    const [cardData, setCardData] = useState(data);
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [order, setOrder] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);

    useEffect(() => {
        if (bestScore === 12) {
            alert('You won!');
            setCardData(data);
            setScore(0);
        }
    }, [bestScore]);

    const handleClickCard = (cardId) => {
        console.log(cardId);
        const cardIndex = cardData.findIndex((item) => item.id === cardId);
        const newOrder = shuffle(order);

        if (cardData[cardIndex].isClicked === false) {
            setCardData((prev) => {
                return prev.map((item) => {
                    return cardId === item.id ? { ...item, isClicked: true } : item;
                });
            });
            setScore((prev) => (prev += 1));
            setOrder(newOrder);
            if (score >= bestScore && bestScore < 12) {
                setBestScore((prev) => (prev += 1));
            }
        } else if (cardData[cardIndex].isClicked === true) {
            setCardData(data);
            setScore(0);
            setOrder(newOrder);
        } else if (score === 11 && bestScore === 12) {
            alert('You won!');
            setScore(0);
        }
    };

    console.log(cardData);

    return (
        <div className="app">
            <header className="header">
                <h1 className="heading">Memory Card Game</h1>
                <h3 className="headingGuidance">
                    Gain points with each new image you click—just don’t pick any twice!{' '}
                </h3>
                <div className="headerInfo">
                    <InfoChip title="Current score" value={score} />
                    <InfoChip title="Best score" value={bestScore} />
                </div>
            </header>
            <main className="main">
                {order.map((item, index) => {
                    return <CardItem cardData={cardData} handleCardClick={handleClickCard} cardId={item} key={item} />;
                })}
            </main>
        </div>
    );
}

export default App;
