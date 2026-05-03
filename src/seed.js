import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';

const products = [
  { name: 'Boubou Senegalais', price: 15000, category: 'Mode', description: 'Boubou traditionnel senegalais' },
  { name: 'Thieboudienne', price: 5000, category: 'Alimentation', description: 'Le plat national senegalais' },
  { name: 'Huile de Karite', price: 3000, category: 'Beaute', description: 'Huile naturelle du Senegal' },
  { name: 'Telephone Samsung', price: 150000, category: 'Technologie', description: 'Smartphone Samsung' },
  { name: 'Baskets Dakar', price: 25000, category: 'Mode', description: 'Baskets made in Dakar' },
  { name: 'Bissap', price: 2000, category: 'Alimentation', description: 'Jus de bissap naturel' },
];

export const seedProducts = async () => {
  for (const product of products) {
    await addDoc(collection(db, 'products'), product);
  }
  console.log('Produits ajoutes !');
};
