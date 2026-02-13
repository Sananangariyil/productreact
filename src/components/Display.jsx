import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function Display({ data }) {

  return (
    <>
    
    <div className='m-3'>
      <Card style={{ width: '100%' }}>
        <Card.Img variant="top" src={data.thumbnail} />
        {console.log(data)
        }

        <Card.Body>
          <Card.Title>{data.title}</Card.Title>
          <Card.Text>{data.category}</Card.Text>
          <Link to={`/view/${data.id}`}>
            <Button variant="primary">View Details</Button>
          </Link>
        </Card.Body>
      </Card>
    
    </div>
    </>
  )
}

export default Display