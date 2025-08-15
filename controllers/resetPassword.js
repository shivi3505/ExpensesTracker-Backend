const bcrypt= require('bcrypt');
const User= require('../models/users');
const ForgetPassword= require('../models/forgetPassword');
const resetPassword= async (req,res)=>{
 const { id } = req.params;
  const { password } = req.body;

  try {
    const request = await ForgetPassword.findOne({ where: { id } });

    if (!request || !request.isactive) {
      return res.status(400).json({ message: 'Invalid or expired link' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.update(
      { password: hashedPassword },
      { where: { id: request.userId } }
    );

    await ForgetPassword.update({ isactive: false }, { where: { id } });

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    res.status(500).json({ message: 'Error resetting password', error: err.message });
  }
}

module.exports= {
    resetPassword
}