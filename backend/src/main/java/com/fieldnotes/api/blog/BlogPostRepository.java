package com.fieldnotes.api.blog;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    List<BlogPost> findAllByStatusOrderByPublishedAtDesc(BlogStatus status);
    List<BlogPost> findAllByOwnerIdOrderByUpdatedAtDesc(Long ownerId);
    Optional<BlogPost> findBySlugAndStatus(String slug, BlogStatus status);
    Optional<BlogPost> findByIdAndOwnerId(Long id, Long ownerId);
    boolean existsBySlug(String slug);
    boolean existsBySlugAndIdNot(String slug, Long id);
}
