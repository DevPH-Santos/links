import { FlatList } from "react-native"
import { styles } from "./styles"
import { categories } from "@/utils/categories"
import { Category } from "@/app/components/category"

export function Lista() {

    return (

        <FlatList
            style={styles.container}
            contentContainerStyle={styles.content}
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (<Category name={item.name} icon={item.icon} isSelected={false} />)}
            horizontal
            showsHorizontalScrollIndicator={false}
        />
    )

}