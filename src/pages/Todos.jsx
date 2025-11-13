import { useEffect, useState, useRef } from "react";
import { fetchTodos } from "../data/todos";
import { Form, Table, Badge, Button, Modal } from "react-bootstrap";


const Todos = () => {
    const newIdRef = useRef()
    const newTitleRef = useRef()

    const [todosRaw, setTodosRaw] = useState([]);
    const [todos, setTodos] = useState([])

    const [onlyWaiting, setOnlywaiting] = useState(false)
    const [itemsPerPage, setItemsPerPage] = useState(5)

    const [curPage, setCurPage] = useState(1)
    const [numPages, setNumPages] = useState(3)

    useEffect(() => {
        setTodosRaw(fetchTodos());
    }, []);

    useEffect(() => {
        if (onlyWaiting)
            setTodos(todosRaw.filter((todo) => !todo.
                completed))
        else setTodos(todosRaw)

        setCurPage(1);
    }, [todosRaw, onlyWaiting]);

    useEffect(() => {
        setNumPages(Math.ceil(todos.length / itemsPerPage))

        setCurPage(1);
    }, [todos, itemsPerPage])

    useEffect(() => {

        if (numPages <= 0) setCurPage(0)
        else if (curPage > numPages) setCurPage(numPages)
        else if (curPage <= 0) setCurPage(1)
    }, [numPages, curPage])

    const waitingClicked = (id) => {
        console.log(id)

        setTodosRaw(prevTodosRaw => prevTodosRaw.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: true };
            }
            return todo;
        }));
    }

    const deleteClicked = (id) => {
        setTodosRaw(todosRaw.filter((todo) => todo.id !== id))
    }

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const saveClicked = (id, title) => {
        console.log(id, title)
        if (title.trim() !== "") {
            setTodosRaw([
                ...todosRaw,
                {
                    userId: 1,
                    id,
                    title,
                    completed: false,
                },
            ])
        }


        if (newIdRef.current) newIdRef.current.value = ""
        if (newTitleRef.current) newTitleRef.current.value = ""

        handleClose()
    }

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
    };


    return (

        <div className="px-3 pt-3" style={{ paddingBottom: '5rem' }}>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add todo</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>ID:</Form.Label>
                            <Form.Control
                                value={todosRaw.reduce((prev, todo) => todo.id > prev ? todo.id : prev
                                    , 0
                                ) + 1}
                                disabled={true}

                                ref={newIdRef}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>Title:</Form.Label>
                            <Form.Control
                                placeholder="new todo, here!!!" autoFocus ref={newTitleRef} />
                        </Form.Group>
                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    {/* 🚨 คืนค่าการเรียก saveClicked ด้วยการอ่าน ID จาก ref */}
                    <Button variant="primary" onClick={() =>
                        saveClicked(Number(newIdRef.current.value),
                            newTitleRef.current.value
                        )
                    }
                    >
                        Save
                    </Button>
                </Modal.Footer>
            </Modal >

            <Form>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <Form.Check
                        type="switch"
                        id="custom-switch"
                        label="Show only waiting"
                        onChange={(e) => { setOnlywaiting(e.target.checked) }}
                    />
                    <Form.Select aria-label="Default select example"
                        className="w-25"
                        onChange={handleItemsPerPageChange}
                        value={itemsPerPage}
                    >
                        <option value={5}>5 items per page</option>
                        <option value={10}>10 items per page</option>
                        <option value={50}>50 items per page</option>
                        <option value={100}>100 items per page</option>
                    </Form.Select>
                </div>
            </Form>

            {/* table */}
            <div>
                <Table striped bordered hover>
                    <thead className="table-dark">
                        <tr>
                            <th className="text-center" style={{ width: "4rem" }}>ID</th>
                            <th className="text-center">Title</th>
                            <th className="text-end" style={{ width: "12rem" }}>Completed&nbsp;

                                <Button size="sm" onClick={() => handleShow()}>
                                    <i className="bi bi-plus "></i>
                                </Button>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {

                            todos.filter((todo, index) => {
                                return index >= (curPage - 1) * itemsPerPage
                                    &&
                                    index <= curPage * itemsPerPage - 1
                            })

                                .map((todo) => {
                                    return (
                                        <tr key={todo.id}>
                                            <td>
                                                <h5><Badge bg="secondary">{todo.id}</Badge></h5>
                                            </td>
                                            <td>{todo.title}</td>
                                            <td className="text-end">
                                                {todo.completed ? (
                                                    <Badge bg="success">
                                                        done&nbsp;<i className="bi bi-check"></i>
                                                    </Badge>
                                                ) : (
                                                    <Button variant="warning" onClick={() => waitingClicked(todo.id)}
                                                    >
                                                        Waiting&nbsp;<i className="bi bi-clock"></i>
                                                    </Button>
                                                )}
                                                &nbsp;
                                                <Button variant="danger" onClick={() => deleteClicked(todo.id)}>
                                                    <i className="bi bi-trash"></i>
                                                </Button>
                                            </td>
                                        </tr>
                                    )
                                })
                        }

                    </tbody>
                </Table>
            </div>

            {/* Pagination Controls */}
            {todos.length > 0 && (
                <div className="text-center mt-2">
                    <Button
                        variant='outline-primary'
                        onClick={() => setCurPage(1)}
                        disabled={curPage <= 1}
                    >
                        First
                    </Button>
                    &nbsp;
                    <Button
                        variant='outline-primary'
                        onClick={() => curPage > 1 && setCurPage((p) => p - 1)}
                        disabled={curPage <= 1}
                    >
                        Previous
                    </Button>
                    &nbsp;
                    <span>
                        {curPage}&nbsp;/&nbsp;{numPages}
                    </span>
                    &nbsp;
                    <Button
                        variant='outline-primary'
                        onClick={() => curPage < numPages && setCurPage((p) => p + 1)}
                        disabled={curPage >= numPages}
                    >
                        Next
                    </Button>
                    &nbsp;
                    <Button
                        variant='outline-primary'
                        onClick={() => {
                            setCurPage(numPages)
                        }}
                        disabled={curPage >= numPages}
                    >
                        Last
                    </Button>
                </div>
            )}
        </div>
    );
};

export default Todos;
