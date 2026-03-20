const Todo = require('../models/todo');
const User=require('../models/user');

const todoController={
    
    getAllTodos:async(req,res)=>{
       
         try {                                                
                                                           //populate method just user neme emai pakka matum
            const todos = await Todo.find( {},{"__v": 0 } ) .populate('user','name email');

            return res.status(200).json(todos);
        } catch (error) {
            return res.status(500).json({
                message: `fetching all todos failed: ${error.message}`
            });
        }

    },
    createTodo :async(req,res)=>{
        try{
            // postman la created data is receving and destructuring method

            const {title,description}=req.body;

            //get the logged in user;s userid bcause entha user ethana post potrukanganu pakurathuku
            const userId=req.userId;
             
            const newTodo=new Todo({
                title,
                description,
                user:userId
            });
             // saved data in the database to this method

            const savedTodo= await newTodo.save();  
            
            
            // get the looged in user data
            const user= await User.findById(userId);
            //user post panna todoid a array kulla push panni pakanum
             user.todos.push(savedTodo._id);

             //update the user object
             await user.save();
            
            //data.savedtodo:postmanlaye pakura method
            return res.status(200).json({message:"todo created successfilly " ,data:savedTodo});
            
        }catch(error){
            return res.status(500).json({
                message:`creating new todo failed : ${error.message}`
            })
        }
        
    },
    getTodoById :async(req,res)=>{
        try{
            const {id}=req.params;
            const todo=await Todo.findById(id);
            res.status(200).json(todo);

        }catch(error){
            return res.status[500].json({
                message: `fetching todo failed:${error.message}`

            });

        }
    },

    updateTodo :async(req,res)=>{
        try{
            const {id}=req.params;
            const  {isCompleted}=req.body;
            const updatedTodo=await Todo.findByIdAndUpdate(id,{isCompleted}, {new:true} );
            res.status(200).json({message:'todo update successful',data:updatedTodo});

        }catch(error){
            return res.status[500].json({
                message: `update todo failed:${error.message}`

            });

        }
        
    },

     patchTodo :async(req,res)=>{
        res.json({message:"patch Todo"});
    },

     deleteTodo :async(req,res)=>{
        try{
            const {id}=req.params;
            
            await Todo.findByIdAndDelete(id);
            res.status(200).json({message:'todo deleted successful'});

        }catch(error){
            return res.status[500].json({
                message: `delete todo failed:${error.message}`

            });

        }
    }


}

module.exports=todoController;
