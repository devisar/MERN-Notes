import Student from "./Student";
import Counter from "./Counter";
import Message from "./Message";

function App() {
    return (
        <div>
            <h1>React Application</h1>

            <Student
                name="Anusha"
                rollno="101"
                department="CSE"
            />

            <hr />

            <Counter />

            <hr />

            <Message />
        </div>
    );
}

export default App;