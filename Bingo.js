import React from 'react';
import './Bingo.css';

class Bingo extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: this.populateData(),
      card: []
    };
    this.state.card = this.populateCard();
  }

  populateData() {
    const data = [];
    for (let i = 1; i <= 75; i++) {
      data.push(i);
    }
    return data;
  }

  populateCard() {
    const numbers = this.state.data;
    const card = [];
    for (let row = 0; row < 5; row++) {
      const offset = row * 15;
      let count = 0;
      while (count < 5) {
        const idx = offset + Math.floor(Math.random() * 15);
        const number = numbers[idx];
        if (!card.includes(number)) {
          card.push(number);
          count++;
        }
      }
    }
    return card;
  }

  getNumber(idx) {
    const bingoCard = this.state.card;
    return bingoCard[idx];
  }

  render() {
    return (
      <div id="bingo-container">
        <div id="board">
          {[0, 1, 2, 3, 4].map(row => (
            <div className="row" key={row}>
              {[0, 1, 2, 3, 4].map(col => {
                const index = row + col * 5;
                const value = (row === 2 && col === 2) ? 'FREE' : this.getNumber(index);
                return (
                  <div className="bingo" key={col}>
                    <span>{value}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Bingo;
