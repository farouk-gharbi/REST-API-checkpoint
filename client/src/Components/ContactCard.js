import Card from 'react-bootstrap/Card';
import {Button} from 'react-bootstrap'
import { Link } from 'react-router-dom';
import {useDispatch} from 'react-redux'
import { deleteContact } from '../Redux/Actions';

const ContactCard = ({el}) => {

  const dispatch = useDispatch()
  
  return (
    <Card style={{ width: '18rem' }} className='contactCard'>
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{el.age}</Card.Subtitle>
        <Card.Text>
          {el.email}
        </Card.Text>
         <Link to={`/EditContact/${el._id}`}><Button id='h1'>Edit</Button></Link> 
         <Button id='h1' variant='danger' onClick={()=> dispatch(deleteContact(el._id))}>Delete</Button>
      </Card.Body>
    </Card>
  )
}

export default ContactCard