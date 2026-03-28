import axios from 'axios';
import tradly from 'tradly';

export default async function handler(req, res) {
  const { key } = req.query;
  console.log('req.query', req.query);
  console.log('process.env.API_KEY,', process.env.API_KEY);
  console.log('process.env.ENVIRONMENT,', process.env.ENVIRONMENT);
  tradly.init
    .config({
      token: process.env.API_KEY,
      environment: process.env.ENVIRONMENT,
    })
    .then(async () => {
      console.log('trandly.app', tradly.app);
      const response = await tradly.app.getConfigList({
        paramBody: key,
      });
      console.log('response', response);
      if (!response.error) {
        res.status(200).send(response.data);
      } else {
        res.status(500).send(response.error);
      }
    });
}
