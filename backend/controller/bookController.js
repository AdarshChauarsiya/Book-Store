const book=require('../models/booksModel');
const Allbooks=require('../models/AllbooksModel');



const takebookbyuser = async (req, res) => { 
  try {
    const { book_id, book_title, book_category, book_description, book_author,book_image_url } = req.body;
    // console.log("-==============",req.body);
    console.log(book_description);
    const user_id = req.user.id; // Assuming user ID is available in req.user (set by the JWT authentication middleware)
    // Check if the book has already been taken by the user
    const existingBook = await book.findOne({ book_id, user_id });
    if (existingBook) {
      return res.send("You have already added this book to your collection.");
    }
    // Create a new book record for the user
    const newBook = new book({
      book_id,
      book_title,
      book_category,
      book_description,
      book_author,
      user_id,
      book_image_url,
    });

    // Save the book in the database
    await newBook.save();
    // Redirect to the user's profile or another page after adding the book
    res.render('welcome'); // You can change this to any page you want after book is added
  } catch (error) {
    console.error("Error adding book:", error);
    res.status(500).send("Internal Server Error");
  }
};


const userbook=async (req,res)=>{
  try{
        const userid=req.user.id;   /// req.user  -->  { id: 2, email: 'adarsh@gmail.com', iat: 1746981207, exp: 1747067607 }
        // console.log("++++++++++",req.user);
        const books = await book.find({ user_id: userid });
        // console.log("--0----0-0-0-0--",books);
        return res.render("userBooks", { books });
        // res.status(201).json({
        //   message: "Book Fetched successfully",
        //   books,
        // });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// sending one book at a time
// const createbook=async(req,res)=>{
//   try{
//     console.log("==============================================================",req.body);
//         const { book_id, book_title, book_category, book_description, book_author } = req.body;
//         const newUser = new Allbooks({ book_id, book_title,book_category,book_description,book_author});
//         const saveduser= await newUser.save();
//         res.status(201).json({
//             message: "Book created successfully",
//             user:saveduser
//         });
//     } catch (error) {
//         console.error("Error creating user:", error);
//         res.status(500).json({ error: "Internal server error" });
//     }
// }

// sending lot of book at a time

const createbook = async (req, res) => {
  try {
    // Assuming the request body contains an array of books
    const books = req.body; // An array of books

    // Log the books to verify the data
    console.log("Received books data:", books);

    // Use map to save all books
    const savedBooks = await Promise.all(books.map(async (bookData) => {
      const { book_id, book_title, book_category, book_description, book_author,book_image_url } = bookData;
      
      const newBook = new Allbooks({
        book_id,
        book_title,
        book_category,
        book_description,
        book_author,
        book_image_url
      });

      // Save each book
      return await newBook.save();
    }));

    // Send response with all saved books
    res.status(201).json({
      message: "Books created successfully",
      data: savedBooks
    });
  } catch (error) {
    console.error("Error creating books:", error);
    res.status(400).json({ error: error.message });
  }
};





const allbooks=async(req,res)=>{
  try{
    const books = await  Allbooks.find();
    // console.log(u);
    return res.render('allbooks', { books });
  }
  catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};



module.exports={takebookbyuser,userbook,allbooks,createbook};