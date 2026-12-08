import {fastify} from "fastify"
import cors from "@fastify/cors"

const PORT = process.env.PORT

const server = fastify({logger: true})
server.register(cors,{
  origin: "*",
})

const drivers: Drivers[] = [
  { id: "1", name: "Lando Norris", team: "McLaren" },
  { id: "2", name: "Oscar Piastri", team: "McLaren" },
  { id: "3", name: "Kimi Antonelli", team: "Mercedes" },
  { id: "4", name: "George Russell", team: "Mercedes" },
  { id: "5", name: "Charles Leclerc", team: "Ferrari" },
  { id: "6", name: "Lewis Hamilton", team: "Ferrari" },
  { id: "7", name: "Max Verstappen", team: "Red Bull Racing" },
  { id: "8", name: "Isack Hadjar", team: "Red Bull Racing" },
  { id: "9", name: "Liam Lawson", team: "Racing Bulls" },
  { id: "10", name: "Arvid Lindblad", team: "Racing Bulls" },
  { id: "11", name: "Fernando Alonso", team: "Aston Martin" },
  { id: "12", name: "Lance Stroll", team: "Aston Martin" },
  { id: "13", name: "Alex Albon", team: "Williams" },
  { id: "14", name: "Carlos Sainz", team: "Williams" },
  { id: "15", name: "Pierre Gasly", team: "Alpine" },
  { id: "16", name: "Franco Colapinto", team: "Alpine" },
  { id: "17", name: "Esteban Ocon", team: "Haas" },
  { id: "18", name: "Oliver Bearman", team: "Haas" },
  { id: "19", name: "Gabriel Bortoleto", team: "Audi" },
  { id: "20", name: "Nico Hülkenberg", team: "Audi" },
  { id: "21", name: "Sergio Pérez", team: "Cadillac" },
  { id: "22", name: "Valtteri Bottas", team: "Cadillac" },
];

const teams: Team[] = [
  {
    id: "1",
    name: "Mercedes",
    localized: "Brackley, United Kingdom",
  },
  {
    id: "2",
    name: "McLaren",
    localized: "Woking, United Kingdom",
  },
  {
    id: "3",
    name: "Ferrari",
    localized: "Maranello, Italy",
  },
  {
    id: "4",
    name: "Red Bull Racing",
    localized: "Milton Keynes, United Kingdom",
  },
  {
    id: "5",
    name: "Racing Bulls",
    localized: "Faenza, Italy",
  },
  {
    id: "6",
    name: "Aston Martin",
    localized: "Silverstone, United Kingdom",
  },
  {
    id: "7",
    name: "Williams",
    localized: "Grove, United Kingdom",
  },
  {
    id: "8",
    name: "Alpine",
    localized: "Enstone, United Kingdom",
  },
  {
    id: "9",
    name: "Haas",
    localized: "Kannapolis, United States",
  },
  {
    id: "10",
    name: "Audi",
    localized: "Hinwil, Switzerland",
  },
  {
    id: "11",
    name: "Cadillac",
    localized: "Fishers, United States",
  },
];

server.get("/teams", async(request, response) => {
 response.type("application/json").code(200);

 if(!teams || teams.length === 0){
    return response.code(404).send({message: "No teams"})
 }
  
 return teams
 
});


server.get("/drivers", async(request, response) =>{
    response.type("application/json").code(200);
    if(!drivers || drivers.length === 0){
        return response.code(404).send({message: "No drivers"});
    }
    
    
    
  return drivers;
      
});

interface IdParams {
  id: string;
}

interface Team {
  id: string;
  name: string;
  localized: string;
}

 interface Drivers{
    id : string;
    name: string; 
    team : string;
}

server.get<{Params: IdParams}>("/drivers/:id", async(request, response) => {
   
   const {id} = request.params
   const driverId = id;

   if (!id.trim()){
     response.type("application/json").code(400);
     return {message: "Bad request"}
    };

    const driver = drivers.find(driver => driver.id ===  driverId)
   
   if(!driver){
    response.type("application/json").code(404);
    return {message: "No Drivers"}
   }else{
     response.type("application/json").code(200); 
     return driver
   };
  
});

server.get<{Params: IdParams}>("/teams/:id", async(request, response) =>{
    const id = request.params.id.trim();
    
    

    if(!/^\d+$/.test(id)){
        response.type("application/json").code(400);
        return{message: "Bad request"}
    }

    const team = teams.find(team => team.id === id);

    if(!team){
        response.type("application/json").code(404);
        return {message: "teams not found"}    
    }
        response.type("application/json").code(200);
        return team;     
    
})


server.listen({port:Number(PORT) || 3333}, () => {
    console.log(`servidor rodando na porta ${PORT}`)
})
