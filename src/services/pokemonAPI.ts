export default async function fetchIMG(noOfImg:number){

const BaseURL:string=`https://pokeapi.co/api/v2/pokemon?limit=${noOfImg}`; // A Pokemon API


const fetchData = async(url: string)=>
    {
    const response = await fetch(url);
    const result = await response.json();
    return result;
    }



   const {results}= await fetchData(BaseURL);

    const dataArray: {Name: string, ImgURL: string}[] = await Promise.all(
    results.map(async ({name,url}: {name: string, url: string}) => {
        const {sprites:{other:{dream_world:{front_default}}}} = await fetchData(url);
        return {Name: name, ImgURL: front_default};
    })
);

return dataArray;
}   

