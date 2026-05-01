import Cart from "../model/cartmodel.js";
import { User } from "../model/usermodel.js";

export const getAllUsers = async(req , res)=>{
    try{
       const id = req.id;
       //find user(admin)
       const user = await User.findById(id);
       if(user.role != "admin"){
        return res.status(400).json({ message: "you are not allowed"});
       }
       const allUsers = await User.find({role:"user"})
       return res.status(200).json(allUsers);

    }catch(error){
       return res.status(500).json({ message: error.message });
    }
}


export const deleteUser = async (req, res) => {
    try {
        const adminId = req.id;
        const { userId } = req.params;

        // check admin
        const admin = await User.findById(adminId);

        if (!admin || admin.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "You are not allowed"
            });
        }

        // delete user's cart 
        await Cart.findOneAndDelete({ userId });

        // delete user
        await User.findByIdAndDelete(userId);
        //return mai saare user bhejege
        const allUsers = await User.find({role:"user"})

        return res.status(200).json({
            success: true,
            message: "User Deleted",
            users: allUsers
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};