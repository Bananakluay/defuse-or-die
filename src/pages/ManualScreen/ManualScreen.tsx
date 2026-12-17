import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './ManualScreen.css';

const instructions: { code: string; steps: ReactNode[] }[] = [
    {
        code: '1',
        steps: [
            <>Press <code>push_button</code> once.</>
        ]
    },
    {
        code: '3',
        steps: [
            <>Pull <code>com_capacitor1</code>.</>
        ]
    },
    {
        code: '4',
        steps: [
            <>Press the keypad buttons in this order: <code>1, 0, 1</code>.</>,
            <>Turn on <code>switch_button2</code> when the timer ends in <code>:1</code>.</>
        ]
    },
    {
        code: '6',
        steps: [
            <>Pull <code>com_resistor2</code>.</>
        ]
    },
    {
        code: '9',
        steps: [
            <>Press <code>push_button</code> twice.</>
        ]
    },
    {
        code: '25',
        steps: [
            <>Pull <code>fuse2</code>.</>,
            <>Press <code>push_button</code> within 4 seconds after the step begins.</>
        ]
    },
    {
        code: '37',
        steps: [
            <>Cut the red wire.</>,
            <>Press <code>push_button</code>.</>,
            <>Turn on <code>switch_button1</code>.</>
        ]
    },
    {
        code: '46',
        steps: [
            <>Pull <code>battery1</code>.</>,
            <>Press <code>push_button</code> 4 times.</>
        ]
    },
    {
        code: '59',
        steps: [
            <>Pull <code>com_transistor_brown</code>.</>,
            <>Press the keypad buttons in this order: <code>1, 9, 1</code>.</>,
            <>Turn off <code>switch_button2</code> when the timer ends in <code>:0</code>.</>
        ]
    },
    {
        code: '78',
        steps: [
            <>Press the keypad buttons in this order: <code>0, 1, 0, 6</code>.</>,
            <>Press <code>push_button</code>.</>
        ]
    },
    {
        code: '93',
        steps: [
            <>Pull <code>com_transistor_blue</code>.</>,
            <>Press <code>push_button</code> within 5 seconds after the step begins.</>
        ]
    },
    {
        code: '112',
        steps: [
            <>Pull <code>chip-main</code>.</>,
            <>Press <code>push_button</code>.</>,
            <>Cut the yellow wire.</>
        ]
    },
    {
        code: '200',
        steps: [
            <>Press <code>push_button</code> twice.</>,
            <>If the Serial Number ends in <code>1</code>, pull <code>com_capacitor2</code>.</>,
            <>If the Serial Number ends in <code>A</code>, press <code>6</code> on the keypad.</>,
            <>Press <code>0</code> and <code>9</code> on the keypad, in that order.</>,
            <>Turn off <code>switch_button1</code>.</>
        ]
    },
    {
        code: '375',
        steps: [
            <>Pull <code>fuse3</code>.</>,
            <>Cut the blue wire within 5 seconds after the step begins.</>,
            <>Press <code>push_button</code>.</>
        ]
    },
    {
        code: '692',
        steps: [
            <>Press the keypad buttons in this order: <code>2, 5, 4, 7</code>.</>,
            <>Pull <code>com_transistor_black</code>.</>,
            <>Press <code>push_button</code> when the timer ends in <code>:8</code>.</>
        ]
    },
    {
        code: '823',
        steps: [
            <>Pull <code>chip-small</code>.</>,
            <>Press the keypad buttons in this order: <code>8, 8</code>.</>,
            <>Press <code>push_button</code>.</>,
            <>Turn on <code>switch_button1</code>.</>
        ]
    },
    {
        code: '1124',
        steps: [
            <>Pull <code>battery2</code>.</>,
            <>Cut the pink wire when the timer ends in <code>:5</code>.</>,
            <>Press and hold <code>push_button</code> when the timer ends in <code>:2</code>.</>,
            <>Press the keypad buttons in this order: <code>4, 5, 9</code>.</>,
            <>Turn off <code>switch_button2</code>.</>
        ]
    },
    {
        code: '3333',
        steps: [
            <>Press <code>push_button</code>.</>,
            <>Press the keypad buttons in this order: <code>5, 3, 2, 2</code>.</>,
            <>If the Serial Number ends in <code>B</code>, pull <code>fuse1</code>.</>,
            <>If the Serial Number ends in <code>A</code>, turn off <code>switch_button1</code>.</>,
            <>Cut the green wire within 4 seconds after the step begins.</>,
            <>Press <code>push_button</code> again.</>
        ]
    },
    {
        code: '5423',
        steps: [
            <>Pull <code>com_capacitor3</code>.</>,
            <>Press the keypad buttons in this order: <code>2, 3, 4, 5</code>.</>,
            <>Turn on <code>switch_button1</code>.</>,
            <>Cut the yellow wire.</>,
            <>Press <code>push_button</code>.</>
        ]
    },
    {
        code: '6584',
        steps: [
            <>Press the keypad buttons in this order: <code>2, 5</code>.</>,
            <>Pull <code>chip-big</code> within 5 seconds after the step begins.</>,
            <>Press and hold <code>push_button</code> when the timer ends in <code>:9</code>.</>,
            <>Turn off <code>switch_button1</code>.</>,
            <>Press <code>push_button</code> when the timer ends in <code>:8</code>.</>
        ]
    },
    {
        code: '8796',
        steps: [
            <>Pull <code>com_resistor1</code>.</>,
            <>Press <code>push_button</code>.</>,
            <>Cut the red wire when the timer ends in <code>:2</code>.</>,
            <>Press and hold <code>push_button</code> when the timer ends in <code>:9</code>.</>,
            <>Turn off <code>switch_button2</code>.</>
        ]
    }
];

function ManualScreen() {
    return (
        <div className="manual-screen">
            <Link to="/" className="back-button">
                ← Back
            </Link>

            <main className="paper">
                <header className="manual-header">
                    <h1>Defuse Or Die!</h1>
                    <h2>Bomb Defusal Manual</h2>
                    <p>
                        Follow the instructions for the displayed bomb code
                        in the exact order listed. Check any time or Serial
                        Number conditions before performing the corresponding action.
                    </p>
                </header>

                {/* Bomb Components Reference */}
                <section className="manual-components">
                    <h2>Bomb Components</h2>
                    <p>
                        Component reference: identify the bomb parts before
                        following the instructions.
                    </p>

                    <img
                        src="/component.jpeg"
                        alt="Bomb components reference"
                    />
                </section>

                <div className="manual-instructions">
                    {instructions.map(({ code, steps }) => (
                        <section className="manual-section" key={code}>
                            <h3>Code {code}</h3>

                            <ol>
                                {steps.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                        </section>
                    ))}
                </div>

                <section className="manual-notes">
                    <h2>Notes</h2>

                    <ul>
                        <li>
                            <strong><code>at</code> time condition:</strong>{' '}
                            Perform the action when the last digit of the
                            timer's seconds display matches the specified
                            digit. For example, <code>:1</code> can mean
                            <code> 05:21</code>, <code>04:11</code>, or
                            <code> 00:01</code>.
                        </li>

                        <li>
                            <strong><code>withIn</code> time condition:</strong>{' '}
                            Perform the action within the specified number
                            of seconds after the step begins. The exact time
                            limit is included.
                        </li>

                        <li>
                            <strong>Serial Number condition:</strong>{' '}
                            Some steps depend on the final character of the
                            Serial Number. If the Serial Number does not match
                            the condition, that step is skipped automatically.
                        </li>

                        <li>
                            Follow the instructions in the listed order.
                            Skipping a required step or performing an action
                            incorrectly may cause the bomb to fail.
                        </li>
                    </ul>
                </section>
            </main>
        </div>
    );
}

export default ManualScreen;
