import React from 'react';
import './Cards.css';
import CardItem from './CardItem.jsx';

function Cards() {
  return (
    <div className='cards'>
      <h1>Check out these EPIC Publications!</h1>
      <div className='cards__container'>
        <div className='cards__wrapper'>
          <ul className='cards__items'>
            <CardItem
              src='images/mein kampf.jpeg'
              text='“If you win, you need not have to explain...If you lose, you should not be there to explain!”
              ― Adolf Hitler'
              label='book'
              path='/Login'
            />
            <CardItem
              src='images/patent.jpeg'
              text='Mathematics ~ Aparna Ghadge'
              label='patent'
              path='/Login'
            />
          </ul>
          <ul className='cards__items'>
            <CardItem
              src='images/micro.jpg'
              text='The Microproccessor is a Miracle'
              label='Journal'
              path='/Login'
            />
            <CardItem
              src='images/phy.jpeg'
              text=' “Energy is liberated matter, matter is energy waiting to happen.”

              - Kranti Bade.'
              label='Journal'
              path='/Login'
            />
            <CardItem
              src='images/behave.jpg'
              text=' Student Behaviour Repot'
              label='Report'
              path='/Login'
            />
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Cards;
