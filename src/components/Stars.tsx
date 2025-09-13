// src/components/Stars.tsx
import styled from 'styled-components';
import Star from './Star';

interface IStarsProps {
  count: number;
}

const StarList = styled.ul`
  display: flex;              
  align-items: center;        
  justify-content: center; 
  list-style-type: none;     
  padding: 0;                
  margin: 0;                
`;

const StarItem = styled.li`
  margin-right: 5px;
`;

const Stars = ({ count }: IStarsProps) => {
  if (!Number.isInteger(count) || count < 1 || count > 5) {
    return null;
  }

  const stars = Array.from({ length: Math.floor(count) }, (_, i) =>
    <StarItem key={`star-${i}`}>
      <Star />
    </StarItem>
  );

  return (
    <StarList>{stars}</StarList>
  );
};

export default Stars;