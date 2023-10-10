import { Service } from "../Service";
import { Store } from "../Store";

export async function _getGoalList(params) {
    return new Promise(async (resolve) => {
        let is_get = true;
        let api = 'goal/list';
        let params = null;
        let auth_token = null;
        try {
            let response = await Service(is_get, api, params, auth_token);
            if (response.status_code == 200) {
                let goallist = response.data.goal_list;
                resolve({ goallists: response.data, status: 'false' })
                Store.dispatch({ type: 'GOAL_LIST', payload: response.data.goal_list });

                console.log('response from apifile', response)
                console.log('goallist', response.data)
                
                return response;
            } else {

            }

        } catch (error) {
            console.log('api error');
        }

    })
}

