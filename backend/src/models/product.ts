import mongoose from 'mongoose';

interface Iimage {
  fileName: string;
  originalName: string;
}

interface IProduct {
  title : string;
  image : Iimage;
  category : string;
  description : string;
  price : number;
}

const imageSchema = new mongoose.Schema<Iimage>({
  fileName: {
    type: String,
    required: true,
  },
  originalName: {
    type: String,
    required: true,
  },
});

const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    unique: true,
  },
  image: imageSchema,
  category: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null,
  },

});

export default mongoose.model<IProduct>('Product', productSchema);
