package com.fieldnotes.api.blog;

import com.fieldnotes.api.security.BlogPrincipal;
import com.fieldnotes.api.user.User;
import com.fieldnotes.api.user.UserRepository;
import java.text.Normalizer;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import static com.fieldnotes.api.blog.BlogDtos.*;

@Service
public class BlogService {
    private final BlogPostRepository blogs;
    private final UserRepository users;

    public BlogService(BlogPostRepository blogs, UserRepository users) {
        this.blogs = blogs;
        this.users = users;
    }

    @Transactional(readOnly = true)
    public java.util.List<BlogResponse> published() {
        return blogs.findAllByStatusOrderByPublishedAtDesc(BlogStatus.PUBLISHED).stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public BlogResponse publishedBySlug(String slug) {
        return blogs.findBySlugAndStatus(slug, BlogStatus.PUBLISHED).map(this::toResponse)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Blog not found"));
    }

    @Transactional(readOnly = true)
    public java.util.List<BlogResponse> ownerBlogs(BlogPrincipal principal) {
        return blogs.findAllByOwnerIdOrderByUpdatedAtDesc(principal.id()).stream().map(this::toResponse).toList();
    }

    @Transactional
    public BlogResponse create(BlogRequest request, BlogPrincipal principal) {
        User owner = users.findById(principal.id()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        String slug = uniqueSlug(request.title(), null);
        BlogPost post = blogs.save(new BlogPost(request.title().trim(), slug, request.excerpt().trim(),
                request.body().trim(), request.category().trim(), request.coverImage(),
                request.status() == null ? BlogStatus.DRAFT : request.status(), owner));
        return toResponse(post);
    }

    @Transactional
    public BlogResponse update(Long id, BlogRequest request, BlogPrincipal principal) {
        BlogPost post = blogs.findByIdAndOwnerId(id, principal.id())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Blog not found"));
        post.update(request.title().trim(), uniqueSlug(request.title(), id), request.excerpt().trim(),
                request.body().trim(), request.category().trim(), request.coverImage(),
                request.status() == null ? BlogStatus.DRAFT : request.status());
        return toResponse(post);
    }

    @Transactional
    public void delete(Long id, BlogPrincipal principal) {
        BlogPost post = blogs.findByIdAndOwnerId(id, principal.id())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Blog not found"));
        blogs.delete(post);
    }

    private String uniqueSlug(String title, Long currentId) {
        String base = Normalizer.normalize(title, Normalizer.Form.NFD).replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
        if (base.isBlank()) base = "story";
        String candidate = base;
        int suffix = 2;
        while (currentId == null ? blogs.existsBySlug(candidate) : blogs.existsBySlugAndIdNot(candidate, currentId)) {
            candidate = base + "-" + suffix++;
        }
        return candidate;
    }

    private BlogResponse toResponse(BlogPost post) {
        return new BlogResponse(post.getId(), post.getTitle(), post.getSlug(), post.getExcerpt(), post.getBody(),
                post.getCategory(), post.getCoverImage(), post.getStatus(),
                new OwnerResponse(post.getOwner().getId(), post.getOwner().getName()),
                post.getCreatedAt(), post.getUpdatedAt(), post.getPublishedAt());
    }
}
