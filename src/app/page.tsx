'use client';

import React, { useState, useCallback } from 'react';


export default function CalculatorPage() {
    const [display, setDisplay] = useState('0');
    const [firstOperand, setFirstOperand] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

    // 音を鳴らすための関数
    const playSound = useCallback((type: 'number' | 'operator' | 'clear' | 'equal') => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;

        const audioCtx = new AudioContext();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;

        // 音の種類によって周波数とエンベロープを変える
        if (type === 'number') {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(500, now);
            oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.1);
            gainNode.gain.setValueAtTime(0.5, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            oscillator.start(now);
            oscillator.stop(now + 0.1);
        } else if (type === 'operator') {
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(300, now);
            oscillator.frequency.linearRampToValueAtTime(400, now + 0.1);
            gainNode.gain.setValueAtTime(0.3, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.2);
            oscillator.start(now);
            oscillator.stop(now + 0.2);
        } else if (type === 'clear') {
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(150, now);
            oscillator.frequency.exponentialRampToValueAtTime(50, now + 0.2);
            gainNode.gain.setValueAtTime(0.3, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            oscillator.start(now);
            oscillator.stop(now + 0.2);
        } else if (type === 'equal') {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, now);
            oscillator.frequency.linearRampToValueAtTime(800, now + 0.1);
            oscillator.frequency.linearRampToValueAtTime(600, now + 0.2);
            gainNode.gain.setValueAtTime(0.5, now);
            gainNode.gain.linearRampToValueAtTime(0.01, now + 0.3);
            oscillator.start(now);
            oscillator.stop(now + 0.3);
        }
    }, []);

    const inputDigit = (digit: string) => {
        playSound('number');
        if (waitingForSecondOperand) {
            setDisplay(digit);
            setWaitingForSecondOperand(false);
        } else {
            setDisplay(display === '0' ? digit : display + digit);
        }
    };

    const inputDecimal = () => {
        playSound('number');
        if (waitingForSecondOperand) {
            setDisplay('0.');
            setWaitingForSecondOperand(false);
            return;
        }
        if (!display.includes('.')) {
            setDisplay(display + '.');
        }
    };

    const clear = () => {
        playSound('clear');
        setDisplay('0');
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecondOperand(false);
    };

    const performOperation = (nextOperator: string) => {
        playSound(nextOperator === '=' ? 'equal' : 'operator');
        const inputValue = parseFloat(display);

        if (firstOperand === null) {
            setFirstOperand(inputValue);
        } else if (operator) {
            const result = calculate(firstOperand, inputValue, operator);
            setDisplay(String(result));
            setFirstOperand(result);
        }

        setWaitingForSecondOperand(true);
        setOperator(nextOperator);
    };

    const calculate = (first: number, second: number, op: string) => {
        switch (op) {
            case '+':
                return first + second;
            case '-':
                return first - second;
            case '*':
                return first * second;
            case '/':
                return first / second;
            case '=':
                return second;
            default:
                return second;
        }
    };

    return (
        <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-4 font-[family-name:var(--font-zen-maru)]">
            <h1 className="text-3xl font-bold text-pink-500 mb-6 drop-shadow-sm">
                かわいいけいさんき 🐻
            </h1>

            <div className="bg-white p-6 rounded-[40px] shadow-xl border-4 border-pink-200 w-full max-w-xs relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 left-0 w-full h-32 opacity-20 pointer-events-none z-0">
                    {/* Background pattern or simple decoration can go here if needed */}
                </div>

                {/* Animal Sticker */}
                <div className="flex justify-center -mt-4 mb-2 relative z-10">
                    <img
                        src="/images/calculator-sticker.png"
                        alt="Cute animals"
                        className="w-24 h-24 object-contain shadow-sm rounded-full bg-white p-1 border-2 border-pink-100"
                    />
                </div>

                {/* Display */}
                <div className="bg-blue-50 rounded-[20px] p-4 mb-6 text-right border-2 border-blue-100">
                    <span className="text-4xl text-slate-700 font-medium tracking-widest overflow-hidden block h-12">
                        {display}
                    </span>
                </div>

                {/* Buttons Grid */}
                <div className="grid grid-cols-4 gap-3">
                    {/* First Row */}
                    <CalculatorButton onClick={clear} color="red" className="col-span-3">C (クリア)</CalculatorButton>
                    <CalculatorButton onClick={() => performOperation('/')} color="orange">÷</CalculatorButton>

                    {/* Second Row */}
                    <CalculatorButton onClick={() => inputDigit('7')} color="default">7</CalculatorButton>
                    <CalculatorButton onClick={() => inputDigit('8')} color="default">8</CalculatorButton>
                    <CalculatorButton onClick={() => inputDigit('9')} color="default">9</CalculatorButton>
                    <CalculatorButton onClick={() => performOperation('*')} color="orange">×</CalculatorButton>

                    {/* Third Row */}
                    <CalculatorButton onClick={() => inputDigit('4')} color="default">4</CalculatorButton>
                    <CalculatorButton onClick={() => inputDigit('5')} color="default">5</CalculatorButton>
                    <CalculatorButton onClick={() => inputDigit('6')} color="default">6</CalculatorButton>
                    <CalculatorButton onClick={() => performOperation('-')} color="orange">-</CalculatorButton>

                    {/* Fourth Row */}
                    <CalculatorButton onClick={() => inputDigit('1')} color="default">1</CalculatorButton>
                    <CalculatorButton onClick={() => inputDigit('2')} color="default">2</CalculatorButton>
                    <CalculatorButton onClick={() => inputDigit('3')} color="default">3</CalculatorButton>
                    <CalculatorButton onClick={() => performOperation('+')} color="orange">+</CalculatorButton>

                    {/* Fifth Row */}
                    <CalculatorButton onClick={() => inputDigit('0')} color="default" className="col-span-2">0</CalculatorButton>
                    <CalculatorButton onClick={inputDecimal} color="default">.</CalculatorButton>
                    <CalculatorButton onClick={() => performOperation('=')} color="green">=</CalculatorButton>
                </div>
            </div>

            <div className="mt-8 text-center text-gray-500 text-sm">
                <p>音が出るよ♪</p>
            </div>
        </div>
    );
}

// Button Component
type ButtonProps = {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
    color?: 'default' | 'orange' | 'green' | 'red';
};

function CalculatorButton({ onClick, children, className = '', color = 'default' }: ButtonProps) {
    const colorClasses = {
        default: 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200',
        orange: 'bg-orange-100 text-orange-600 hover:bg-orange-200 border-orange-200',
        green: 'bg-green-100 text-green-600 hover:bg-green-200 border-green-200',
        red: 'bg-pink-100 text-pink-600 hover:bg-pink-200 border-pink-200',
    };

    return (
        <button
            onClick={onClick}
            className={`
        ${colorClasses[color]}
        h-16 text-2xl font-bold rounded-full border-b-4 active:border-b-0 active:translate-y-1 transition-all
        shadow-sm flex items-center justify-center
        ${className}
      `}
        >
            {children}
        </button>
    );
}
