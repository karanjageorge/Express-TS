//src/index.ts
import express from 'express';
import { PrismaClient } from "@prisma/client";


const app = express();
const client = new PrismaClient();

app.use(express.json());


app.get("/products", async (_req, res) => {
  try{
   const products = await client.product.findMany();

   if(products.length === 0){
    return res.status(404).json({message:"No products found"});

   }
   res.status(200).json(products);

  }catch(e){
    res.status(500).json({message:"Something went wrong!!",  })

  }
  
});

app.post("/products",async (req, res) => {
  try{
    const {productName, productDescription,   unitsLeft } = req.body;

    //validation
     if (!productName || unitsLeft === undefined) {
      return res.status(400).json({ message: "input required fields" });
    }


    const created = await client.product.create({
      data:{
        productName,
        productDescription,
        unitsLeft
      }
    })
    res.status(201).json({message:"Product created successfully"})

  }catch(e){
    res.status(500).json({message:"Something went wrong!!",  })


  }

})

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`App running at http://localhost:${PORT}`);
});