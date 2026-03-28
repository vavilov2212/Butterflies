import axios from 'axios';
import tradly from 'tradly';
import { base_url } from '../../constant/url';

export default async function handler(req, res) {
  tradly.init
    .config({
      token: process.env.API_KEY,
      environment: process.env.ENVIRONMENT,
    })
    .then((response) => {
      console.log('response', response);
      console.log('tradly.app', tradly.app)
      res
        .status(200)
        .send({ status: 'connected', host_name: req.headers.host });
    });
}
