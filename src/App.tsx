import './App.css'
import './services/pokemonAPI.ts'
import { useEffect,useState } from 'react';
import fetchIMG from './services/pokemonAPI.ts'
import TopPanel from './components/topPanel.tsx';

function App() {
    
        const [data, setData] = useState<{Name:string,ImgURL:string}[]>([]);
        const [clickedArray, updateArray] = useState<{Name:string}[]>([]);
        const [score, updateScore]= useState(0);
        const [maxScore, updateMaxScore] = useState(0);

        function isInArray(key:string){
        if(clickedArray.find(item => item.Name === key)){return true;}
        else {return false;}
        }

        function manageScore(key:string){

                if(score>=maxScore){updateMaxScore(score);}
                if(!isInArray(key)){updateScore(c=>c+1);}
                else{updateScore(0); updateArray([]);}
                data.sort(() => Math.random() - 0.5);
        
        }

        function handleClick(key:string){
                updateArray((prev) => [...prev, {Name: key}]);
                console.clear();
                console.log("clicked Pokemon ", key);
                manageScore(key);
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
        <TopPanel score={score} maxScore={maxScore}/>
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
