import React, { useEffect, useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	// fetch async --> asincrono 
	const [myUser, setMyUser] = useState('pepe');
	const [data, setData] = useState({});
	const [newTask, setNewTask] = useState('');
	const [error, setError] = useState('')
	const url = 'https://playground.4geeks.com/todo'

	useEffect(() => {
		getMyUser()
	}, [])// para que se ejecute una sola vez al cargarse el componente


	const getMyUser = async () => {
		try {
			//codigo
			const resp = await fetch(url + '/users/' + myUser)

			if (resp.status === 404) {
				throw new Error('404 - usuario no encontrado')
			}
			const data = await resp.json()
			console.log(data)
			return setData(data)
		} catch (error) {
			//manejo de errores	
			console.log(error)
			createMyUser()

		}
	}

	const createMyUser = async () => {
		try {
			//codigo
			const resp = await fetch(url + '/users/' + myUser, {
				method: "POST",
				headers: {
					'Content-Type': 'application/json'
				}
			})
			if (resp.ok) return getMyUser();
			throw new Error('la magia negra se acabo');
		} catch (error) {
			//manejo de errores	
			console.log(error)
		}
	}

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			//codigo
			if (newTask.trim().length === 0) {
				return setError('no puede estar vacia la tarea')
			}
			if (newTask.trim().length < 3) {
				return setError('Tiene que ser superior a 3 caracteres')
			}
			const formatedData = {
				label: newTask.trim(),
				is_done: false
			}
			const resp = await fetch(url + '/todos/' + myUser, {
				method: "POST",
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(formatedData)
			})
			if (!resp.ok) throw new Error('request not ok')
			setNewTask('')
			return getMyUser()
		} catch (error) {
			//manejo de errores	
			console.log(error)
		}
	}

	const handleDelete = async (id) => {
		try {
			//codigo
			const resp = await fetch(url + '/todos/' + id, {
				method: "DELETE"
			})
			if (!resp.ok) throw new Error('error deleting ')
			return getMyUser()
		} catch (error) {
			//manejo de errores	
			console.log(error)
			setError(error)
		}
	}

	//PUT -- necesita un ID para modificar, un body con informacion para actualizar el registro en bd		
	const handleDone = async ({ label, is_done, id }) => {
		try {
			const formatedData = {
				label,
				is_done: !is_done
			}
			const resp = await fetch(url + '/todos/' + id, {
				method: "PUT",
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(formatedData)
			})

			if (!resp.ok) throw new Error('error completing task')
			return getMyUser()
		} catch (error) {
			console.log(error)
			setError(error)
		}
	}


	useEffect(() => {
		if (error != '') {
			setTimeout(() => {
				setError('')
			}, 3000)
		}
	}, [error]) // para quitar el error de el estado



	return (
		<div className="text-center">


			<h1 className="text-center mt-5">Lista de tareas de {data.name}</h1>

			{error && <div className="bg-danger"> {error}</div>}

			<form onSubmit={handleSubmit} >
				<input type="text" value={newTask} onChange={e => setNewTask(e.target.value)} />
				<input type="submit" />
			</form>

			<ul>

				{data.todos?.map(el => <li key={el.id}
					className={el.is_done ? 'bg-success' : 'border'}
				>{el.label}
					<span className={`fa-solid mx-3 ${el.is_done? 'fa-circle-xmark': 'fa-check'}`} onClick={() => handleDone(el)}></span>
					<span className="fa-solid fa-trash " onClick={() => handleDelete(el.id)}></span>
				</li>)}
			</ul>

		</div>
	);
};

export default Home;