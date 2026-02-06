import { LineChart01 } from "@/components/line-chart-01";
import {BarChart01} from "@/components/bar-chart-01";
import PieChart01 from "@/components/pie-chart-01";


export default function Dashboard(){
    return (
        <div>
            <LineChart01 />  
            <BarChart01 />
            <PieChart01 />
        </div>
    );
}
    