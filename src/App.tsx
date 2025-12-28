import './App.css'
import './services/pokemonAPI.ts'
import { useEffect,useState } from 'react';
import fetchIMG from './services/pokemonAPI.ts'

import TopPanel from './components/topPanel.tsx';




function App() {


    
        const [data, setData] = useState<{Name:string,ImgURL:string}[]>([]);
        const [clickedArray, updateArray] = useState<{Name:string}[]>([]);

        function handleClick(key:string){

                updateArray((prev) => [...prev, {Name: key}]);
                console.clear();
                console.log("clicked Pokemon ", key);
            

        }


    useEffect(() => {
        console.log("Clicked array updated:", ...clickedArray);
    }, [clickedArray]); 

        useEffect(()=>{
                const loadData = async () => {
                        const result = await fetchIMG(9);
                        setData(result);                        
                };
                loadData();
        },[]);
 

        return(
        <>
        <TopPanel/>
        <div className="imgCardHolder">
        {data.map((dataObject) => (
                <div className="imgCard" key={dataObject.Name} onClick={() => handleClick(dataObject.Name)}>
                         <img src={dataObject.ImgURL}></img> 
                </div>
        ))}
        </div>
        </>
        );
}       

export default App
