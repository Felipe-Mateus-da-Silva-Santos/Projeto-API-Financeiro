import { ObjectId } from 'mongodb';
import { obterBanco } from '../config/database.js';

function colecao() {
  return obterBanco().collection('usuarios');
}

// READ
export async function listarUsuarios() {
  return colecao().find().toArray();
}

export async function buscarUsuarioPorId(id) {
   if (!ObjectId.isValid(id)) {
    return null;
    }
    return colecao().findOne({ _id: new ObjectId(id) });
}
// Inserir
export async function criarUsuario (usuario){
  const resultado = await colecao().insertOne(usuario);
  return { _id: resultado.insertedId, ...usuario };
}

// Atualizar
export async function atualizarUsuario (id, dados) {
  if (!ObjectId.isValid(id)){
    return false;
  }
   const resultado = await colecao().updateOne({ _id: new ObjectId(id) }, { $set: dados });
   return resultado.matchedCount > 0;
  
}

// Remover
export async function deletarUsuario(id) {
  if (!ObjectId.isValid(id)) {
    return false;
  }
  const resultado = await colecao().deleteOne({ _id: new ObjectId(id) });
  return resultado.deletedCount > 0;
 }
