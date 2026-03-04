import React, { useState, useEffect } from 'react';
import { Input, Button, Typography, Alert } from 'antd';

const GuessingGame: React.FC = () => {
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [guess, setGuess] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(0);
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<'info' | 'success' | 'error' | 'warning'>('info');
  const [gameOver, setGameOver] = useState<boolean>(false);

  // Khởi tạo trò chơi
  const initGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(0);
    setMessage('Máy đã sinh số từ 1 đến 100. Mời bạn đoán!');
    setStatus('info');
    setGameOver(false);
    setGuess('');
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleGuess = () => {
    const numGuess = parseInt(guess);
    if (isNaN(numGuess) || numGuess < 1 || numGuess > 100) {
      setMessage('Vui lòng nhập một số hợp lệ từ 1 đến 100!');
      setStatus('warning');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (numGuess === targetNumber) {
      setMessage(`Chúc mừng! Bạn đã đoán đúng số ${targetNumber}!`);
      setStatus('success');
      setGameOver(true);
    } else if (newAttempts >= 10) {
      setMessage(`Bạn đã hết lượt! Số đúng là ${targetNumber}.`);
      setStatus('error');
      setGameOver(true);
    } else if (numGuess < targetNumber) {
      setMessage('Bạn đoán quá thấp!');
      setStatus('warning');
    } else {
      setMessage('Bạn đoán quá cao!');
      setStatus('warning');
    }
    setGuess('');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px' }}>
      <Typography.Title level={2}>Trò chơi đoán số</Typography.Title>
      <Alert message={message} type={status} showIcon style={{ marginBottom: '20px' }} />
      <div style={{ marginBottom: '20px' }}>
        <Input
          type="number"
          placeholder="Nhập số từ 1 đến 100"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onPressEnter={handleGuess}
          disabled={gameOver}
          style={{ marginBottom: '10px' }}
        />
        <Button
          type="primary"
          onClick={handleGuess}
          disabled={gameOver}
          block
        >
          Đoán
        </Button>
      </div>
      <Typography.Paragraph>Số lần đoán: {attempts}/10</Typography.Paragraph>
      {gameOver && (
        <Button type="default" onClick={initGame} block>
          Chơi lại
        </Button>
      )}
    </div>
  );
};

export default GuessingGame;
