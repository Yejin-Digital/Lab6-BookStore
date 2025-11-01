import styled, { css } from 'styled-components';

export const Button = styled.button`
  border: 2px solid;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: box-shadow border 1s ease-in-out;
  font-size: 20px;
  width: 200px;
  height: 50px;

  ${(props) =>
    props.$edit &&
    css`
      border-color: #6fc5ff;
      background: white;
      color: #6fc5ff;
    `}

  ${(props) =>
    props.$delete &&
    css`
      border-color: #ff6f6f;
      background: white;
      color: #ff6f6f;
    `}

  ${(props) =>
    props.$manageLoan &&
    css`
      border-color: rgb(87, 87, 87);
      background: white;
      color: rgb(87, 87, 87);
      font-size: 16px;
      width: 150px;
      height: 40px;
      border-radius: 5px;
    `}

     ${(props) =>
    props.$quit &&
    css`
      background: rgb(15, 52, 79);
      color: white;
      border-radius: 8px;
      padding: 8px 20px;
      font-size: 20px;
      font-weight: 500;
      width: 150px;
      height: 50px;
    `}

  ${(props) =>
    props.$submit &&
    css`
      background: green;
      color: white;
      border: none;
      border-radius: 4px;
      padding: 8px 20px;
      font-size: 16px;
      font-weight: 500;
      width: 150px;
      height: 40px;
    `}

    &:hover {
    box-shadow: 2px 3px 4px 2px rgb(0, 0, 0, 0.5);
  }
`;
