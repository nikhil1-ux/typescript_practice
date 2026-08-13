import axios, {AxiosResponse} from "Axios"

interface Todo {
  userId: string;
  id: number;
  title: string;
  completed: boolean;
}

axios.get("https://example")
.then((response)=>{
  console.log(response.data)
})

const fetchData = async () => {
  try {
    const response: AxiosResponse<Todo> = await axios.
    get(
      "https//"
      
    );
    console.log("Todo", response.data);

  } 
  catch (error: any) {

    if(axios.isAxiosError(error)){
      console.log("Axios Error",error.message);

      if(error.response){
   console.log(error.response.status);
  }
    }

  
    
  }
}

