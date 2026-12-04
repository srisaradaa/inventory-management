package inventory_management.service;

import inventory_management.entity.Product;
import inventory_management.repository.ProductRepository;
import org.springframework.data.domain.Sort;
import org.springframework.transaction.annotation.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class ProductService {

    private ProductRepository productRepository;

    public List<Product> searchProducts(String name) {
        Sort sort = Sort.by("id");
        if (name == null || name.isBlank()) {
            return productRepository.findAll(sort);
        }
        return productRepository.findByNameContainingIgnoreCase(name, sort);
    }

    @Transactional
    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    @Transactional
    public Product updateProduct(Long id, Product updatedProduct) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setQuantity(updatedProduct.getQuantity());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setSupplier(updatedProduct.getSupplier());
        return existingProduct;
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}
