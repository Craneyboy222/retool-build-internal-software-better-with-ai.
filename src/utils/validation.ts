import * as yup from 'yup';

export const validateUser = async (userData: any) => {
  const schema = yup.object().shape({
    username: yup.string().max(50).required(),
    password: yup.string().min(8).max(255).required(),
    role: yup.string().oneOf(['admin', 'user', 'guest']).required()
  });
  return schema.validate(userData);
};

export const validateTool = async (toolData: any) => {
  const schema = yup.object().shape({
    name: yup.string().max(100).required(),
    created_by: yup.number().required()
  });
  return schema.validate(toolData);
};