package com.fieldnotes.api.blog;

import com.fieldnotes.api.user.User;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "blog_posts", indexes = {
        @Index(name = "idx_blog_posts_status_published_at", columnList = "status,published_at"),
        @Index(name = "idx_blog_posts_owner", columnList = "owner_id")
})
public class BlogPost {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, unique = true, length = 200)
    private String slug;

    @Column(nullable = false, length = 500)
    private String excerpt;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String body;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(name = "cover_image", length = 500)
    private String coverImage;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private BlogStatus status;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "owner_id", nullable = false, foreignKey = @ForeignKey(name = "fk_blog_posts_owner"))
    private User owner;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @Column(nullable = false)
    private Instant updatedAt;

    private Instant publishedAt;

    protected BlogPost() {}

    public BlogPost(String title, String slug, String excerpt, String body, String category,
                    String coverImage, BlogStatus status, User owner) {
        this.title = title;
        this.slug = slug;
        this.excerpt = excerpt;
        this.body = body;
        this.category = category;
        this.coverImage = coverImage;
        this.status = status;
        this.owner = owner;
    }

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
        if (status == BlogStatus.PUBLISHED) publishedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
        if (status == BlogStatus.PUBLISHED && publishedAt == null) publishedAt = updatedAt;
        if (status == BlogStatus.DRAFT) publishedAt = null;
    }

    public void update(String title, String slug, String excerpt, String body, String category,
                       String coverImage, BlogStatus status) {
        this.title = title;
        this.slug = slug;
        this.excerpt = excerpt;
        this.body = body;
        this.category = category;
        this.coverImage = coverImage;
        this.status = status;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getSlug() { return slug; }
    public String getExcerpt() { return excerpt; }
    public String getBody() { return body; }
    public String getCategory() { return category; }
    public String getCoverImage() { return coverImage; }
    public BlogStatus getStatus() { return status; }
    public User getOwner() { return owner; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public Instant getPublishedAt() { return publishedAt; }
}
