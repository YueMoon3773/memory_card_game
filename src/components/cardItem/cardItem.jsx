import { useState, useEffect, use } from 'react';

import './cardItem.scss';
import loading from '../../assets/img/loading.gif';

const serverURL = 'https://pokeapi.co/api/v2/';

const CardItem = ({ cardId, cardData, handleCardClick }) => {
    // console.log({ cardData });

    const cardName = cardData.find((item) => cardId === item.id).name;
    const [imgURL, setImgURL] = useState(loading);

    useEffect(() => {
        let isMounted = true;
        const fetchData = async () => {
            try {
                const res = await fetch(`${serverURL}pokemon/${cardName}`);
                const retrievedData = await res.json();
                setImgURL(retrievedData.sprites.front_default);
            } catch (error) {
                console.log('Error while fetching card image:', error);
                const res = await fetch(`${serverURL}pokemon/ditto`);
                const retrievedData = await res.json();
                setImgURL(retrievedData.sprites.front_default);
            }
        };

        if (isMounted) {
            fetchData();
        }

        return () => {
            isMounted = false;
        };
    }, [cardName]);
    // console.log({ cardId });
    // console.log({ cardName });
    // console.log({ imgURL });

    return (
        <div className="cardItem" onClick={() => handleCardClick(cardId)}>
            <div className="imgWrapper">
                <img className="cardImg" src={`${imgURL}`} alt={cardName} />
            </div>
            <h4 className="cardName">{cardName}</h4>
        </div>
    );
};

export default CardItem;
