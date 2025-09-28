import User from "../models/User.js";

class UserRepository {
  async findById(id) {
    return await User.findById(id);
  }

  async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  async findAll() {
    return await User.find();
  }

  async update(id, userData) {
    return await User.findByIdAndUpdate(
      id,
      { ...userData },
      { new: true, runValidators: true }
    );
  }

  async delete(id) {
    return await User.findByIdAndDelete(id);
  }
}

export default new UserRepository();
