import React, { useState, useEffect, useCallback } from 'react'

const STATE = {
    S0: 'S0',
    S1: 'S1',
    S2: 'S2',
};

const INITIAL_STATE = {
    screen: '0',
    firstNum: null,
    operator: null,
    state: STATE.S0,
    lastSecond: null,
};

const styles = {
    calContainer: {
        margin: '1.2rem auto', 
        width: 'fit-content',
        border: '3px solid black',
        padding: '1rem',
        borderRadius: '20px',
        backgroundColor: 'rgb(240, 240, 240)',
    },
    calScreen: {
        border: '2px solid gray',
        backgroundColor: 'azure',
        textAlign: 'right',
        padding: '0.8rem',
        borderRadius: '10px',
        marginBottom: '1rem',
        fontSize: '3.5rem', 
        fontFamily: 'Arial, sans-serif',
    },
    buttonBase: {
        width: '4rem', 
        height: '4rem', 
        margin: '0.4rem 0.2rem', 
        borderRadius: '10px',
        border: '2px solid gray',
        fontSize: '2rem', 
        cursor: 'pointer',
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    green: { backgroundColor: 'lightgreen' },
    blue: { backgroundColor: 'lightblue' },
    red: { backgroundColor: 'crimson' },
    orange: { backgroundColor: 'orange' },
    student: { 
        textAlign: 'center', 
        fontSize: '1.2rem',
        fontFamily: 'Arial, sans-serif'
    },
    row: {
        display: 'flex',
        justifyContent: 'flex-start',
    }
};

const Calculator = () => {
    const [calcState, setCalcState] = useState(INITIAL_STATE);
    const { screen, firstNum, operator, state, lastSecond } = calcState;

    const calculate = (num1, op, num2) => {
        switch (op) {
            case '+': return num1 + num2;
            case '-': return num1 - num2;
            default: return num1;
        }
    };

    const getCEButtonText = () => {
        return state === STATE.S0 && screen === '0' && firstNum === null && operator === null
            ? 'CE'
            : 'C';
    };

    const ceClicked = () => {
        if (getCEButtonText() === 'CE') {
            setCalcState(prev => ({
                ...prev,
                screen: '0',
                state: prev.state === STATE.S1 ? STATE.S1 : STATE.S0
            }));
        } else {
            setCalcState(INITIAL_STATE);
        }
    };

    const numberClicked = (num) => {
        setCalcState(prev => {
            let newScreen = prev.screen;
            let newState = prev.state;

            if (prev.state === STATE.S2) {
                newScreen = num.toString();
                newState = STATE.S1;
            } else if (prev.state === STATE.S0 || prev.screen === '0') {
                newScreen = num.toString();
                newState = STATE.S1;
            } else {
                if (prev.screen.length < 9) {
                    newScreen += num.toString();
                }
            }
            return { ...prev, screen: newScreen, state: newState };
        });
    };

    const operatorClicked = (op) => {
        setCalcState(prev => {
            let newFirstNum = prev.firstNum;
            let newState = prev.state;

            if (prev.state === STATE.S1) {
                newFirstNum = parseFloat(prev.screen);
                newState = STATE.S2;
            } else if (prev.state === STATE.S0) {
                newFirstNum = 0;
                newState = STATE.S2;
            }
            return { ...prev, firstNum: newFirstNum, operator: op, state: newState };
        });
    };

    const equalClicked = () => {
        setCalcState(prev => {
            let currentFirstNum = prev.firstNum;
            let currentOperator = prev.operator;
            let currentScreen = prev.screen;
            let newLastSecond = prev.lastSecond;
            let secondNum;

            if (currentOperator === '=') {
                if (prev.lastSecond === null) return prev;
                secondNum = prev.lastSecond;
                currentFirstNum = parseFloat(currentScreen);
            } else if (currentFirstNum !== null && currentOperator !== null) {
                secondNum = parseFloat(currentScreen);
                newLastSecond = secondNum;
            } else {
                return prev;
            }

            const opToUse = currentOperator === '=' ? '+' : currentOperator;
            const result = calculate(currentFirstNum, opToUse, secondNum);

            return {
                ...INITIAL_STATE,
                screen: result.toString(),
                operator: '=',
                lastSecond: newLastSecond,
                state: STATE.S0,
            };
        });
    };

    const checkKeyboard = useCallback((event) => {
        const key = event.key;
        if (key >= '0' && key <= '9') {
            numberClicked(Number(key));
        } else if (key === '+') {
            operatorClicked('+');
        } else if (key === '-') {
            operatorClicked('-');
        } else if (key === 'Enter') {
            equalClicked();
        } else if (key === 'Escape') {
            ceClicked();
        }
    }, []);

    useEffect(() => {
        document.addEventListener('keydown', checkKeyboard);
        return () => {
            document.removeEventListener('keydown', checkKeyboard);
        };
    }, [checkKeyboard]);

    const getButtonStyle = (colorStyle, op = null) => {
        let style = { ...styles.buttonBase, ...colorStyle };
        
        if (op && (operator === op || (op === '=' && operator === '='))) {
            style = { ...style, ...styles.orange };
        }
        return style;
    };

    const Button = ({ label, styleType, onClick, disabled = false, op = null }) => {
        let finalStyle = getButtonStyle(styles[styleType], op);
        
        if (styleType === 'green' && (label === '+' || label === '-')) {
            finalStyle = getButtonStyle(styles.green, op);
        } else if (label === '=') {
             finalStyle = getButtonStyle(styles.green, op);
        }

        return (
            <button
                style={finalStyle}
                onClick={onClick}
                disabled={disabled}
            >
                {label === '&Sqrt;' ? '√' : label}
            </button>
        );
    };

    return (
        <div style={styles.calContainer} className='p-4'>
            <div id="screen" style={styles.calScreen}>{screen}</div>
            <div style={styles.row}>
                <Button label="MC" styleType="green" disabled={true} />
                <Button label="MR" styleType="green" disabled={true} />
                <Button label="M+" styleType="green" disabled={true} />
                <Button label="M-" styleType="green" disabled={true} />
                <Button label={getCEButtonText()} styleType="red" onClick={ceClicked} />
            </div>
            <div style={styles.row}>
                <Button label="7" styleType="blue" onClick={() => numberClicked(7)} />
                <Button label="8" styleType="blue" onClick={() => numberClicked(8)} />
                <Button label="9" styleType="blue" onClick={() => numberClicked(9)} />
                <Button label="/" styleType="green" disabled={true} />
                <Button label="&Sqrt;" styleType="green" disabled={true} />
            </div>
            <div style={styles.row}>
                <Button label="4" styleType="blue" onClick={() => numberClicked(4)} />
                <Button label="5" styleType="blue" onClick={() => numberClicked(5)} />
                <Button label="6" styleType="blue" onClick={() => numberClicked(6)} />
                <Button label="*" styleType="green" disabled={true} />
                <Button label="%" styleType="green" disabled={true} />
            </div>
            <div style={styles.row}>
                <Button label="1" styleType="blue" onClick={() => numberClicked(1)} />
                <Button label="2" styleType="blue" onClick={() => numberClicked(2)} />
                <Button label="3" styleType="blue" onClick={() => numberClicked(3)} />
                <Button label="-" styleType="green" onClick={() => operatorClicked('-')} op="-" />
                <Button label="1/x" styleType="green" disabled={true} />
            </div>
            <div style={styles.row}>
                <Button label="0" styleType="blue" onClick={() => numberClicked(0)} />
                <Button label="." styleType="blue" disabled={true} />
                <Button label="+/-" styleType="blue" disabled={true} />
                <Button label="+" styleType="green" onClick={() => operatorClicked('+')} op="+" />
                <Button label="=" styleType="green" onClick={equalClicked} op="=" />
            </div>
            <div style={styles.student} className='p-3'>67109344 อิฐศิวะ ต่อเหล่าทรัพย์</div>
        </div>
    );
}

export default Calculator