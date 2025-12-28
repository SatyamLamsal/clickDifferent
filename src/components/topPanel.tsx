import './components.css'

export default function TopPanel({score = 0, maxScore = 0}: {score?: number, maxScore?: number}){
return(      <div className="scorePanel">
                <div className="dispText">Click The Different Pokemon Each Time</div>
                <div className="scoreBoard">
                        <div className="currentScore">Score: {score}</div>
                        <div className="maxScore">MaxScore:  {maxScore}</div>
                </div>
            </div>
); 
}

