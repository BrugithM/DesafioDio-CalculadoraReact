import styled from 'styled-components';

export const Container = styled.div`
    width: 100%;
    height: 100vh;
    background: linear-gradient(178deg,rgba(84, 140, 46, 1) 22%, rgba(237, 221, 83, 1) 85%, rgba(249, 166, 33, 1) 100%);;
    display: flex;
    align-items: center;
    justify-content: center;
    `
    
    export const Content = styled.div`
    background-color: #114912;
    border:5px solid #114912;
    border-radius: 10px;
    width:25%;
`

export const Row = styled.div`
    display:flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`

export const Column = styled.div`
    display:flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
`
